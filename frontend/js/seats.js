document.addEventListener('DOMContentLoaded', () => {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const busId = urlParams.get('busId');
    const date = urlParams.get('date');

    if (!busId || !date) {
        window.location.href = 'buses.html';
        return;
    }

    const seatMapContainer = document.getElementById('seat-map');
    const loading = document.getElementById('loading');
    const busInfoSummary = document.getElementById('bus-info-summary');
    const summarySeat = document.getElementById('summary-seat');
    const summaryPrice = document.getElementById('summary-price');
    const summaryTotal = document.getElementById('summary-total');
    const continueBtn = document.getElementById('continue-btn');

    let busData = null;
    let bookedSeats = [];
    let selectedSeat = null;

    init();

    async function init() {
        try {
            // Fetch bus details
            const busRes = await apiFetch(`/buses/${busId}`);
            busData = busRes.data;

            // Fetch booked seats
            const bookedRes = await apiFetch(`/bookings/bus/${busId}/date/${date}`);
            bookedSeats = bookedRes.data;

            renderBusInfo();
            renderSeats();

            loading.classList.add('d-none');
            seatMapContainer.classList.remove('d-none');
        } catch (error) {
            showAlert('Failed to load bus or seat data.', 'danger');
        }
    }

    function renderBusInfo() {
        busInfoSummary.innerHTML = `
            <strong>${busData.busName}</strong> (${busData.busNumber})<br>
            <small>${busData.from} to ${busData.to}</small><br>
            <small>Date: ${date}</small><br>
            <small>Time: ${busData.departureTime}</small>
        `;
    }

    function renderSeats() {
        seatMapContainer.innerHTML = '<div class="text-center mb-4 pb-2 border-bottom fw-bold text-muted">Driver Area</div>';
        
        let rowHtml = '';
        for (let i = 1; i <= 38; i++) {
            const isBooked = bookedSeats.includes(i);
            const statusClass = isBooked ? 'reserved' : 'available';
            
            // Left column (1-19) vs Right column (20-38)
            // But layout is usually 2x2.
            // Requirement says: Left side 1-19, Right side 20-38.
            // Let's create rows. Each row has 1 seat left, 1 seat right? No, 38 seats.
            // Let's just do standard layout: 
            // The prompt says "Left side: 1-19, Right side: 20-38".
            // So row 1: Seat 1 (L), Seat 20 (R). Row 2: Seat 2 (L), Seat 21 (R).
        }

        // Wait, better layout: row 1: left (1), L2(2) aisle R1(20) R2(21)... 
        // Prompt says "Left side 1-19, right side 20-38".
        // Let's arrange 19 rows. Each row has Left Seat L, Right Seat R.
        for (let i = 1; i <= 19; i++) {
            const leftSeatNum = i;
            const rightSeatNum = i + 19;

            const isLeftBooked = bookedSeats.includes(leftSeatNum);
            const leftStatus = isLeftBooked ? 'reserved' : 'available';

            const isRightBooked = bookedSeats.includes(rightSeatNum);
            const rightStatus = isRightBooked ? 'reserved' : 'available';

            const row = document.createElement('div');
            row.className = 'seat-row';
            
            row.innerHTML = `
                <div class="d-flex justify-content-between w-100 px-4">
                    <div class="seat ${leftStatus}" data-seat="${leftSeatNum}">${leftSeatNum}</div>
                    <div class="aisle"></div>
                    <div class="seat ${rightStatus}" data-seat="${rightSeatNum}">${rightSeatNum}</div>
                </div>
            `;
            seatMapContainer.appendChild(row);
        }

        // Add click listeners to seats
        document.querySelectorAll('.seat.available').forEach(seatEl => {
            seatEl.addEventListener('click', () => {
                // Deselect previous
                if (selectedSeat) {
                    const prevEl = document.querySelector(`.seat[data-seat="${selectedSeat}"]`);
                    if (prevEl) {
                        prevEl.classList.remove('selected');
                        prevEl.classList.add('available');
                    }
                }

                // If clicking the same seat, just deselect
                if (selectedSeat === parseInt(seatEl.dataset.seat)) {
                    selectedSeat = null;
                    updateSummary();
                    return;
                }

                // Select new
                seatEl.classList.remove('available');
                seatEl.classList.add('selected');
                selectedSeat = parseInt(seatEl.dataset.seat);
                updateSummary();
            });
        });
    }

    function updateSummary() {
        if (selectedSeat) {
            summarySeat.textContent = selectedSeat;
            summaryPrice.textContent = `$${busData.price}`;
            summaryTotal.textContent = `$${busData.price}`;
            continueBtn.disabled = false;
        } else {
            summarySeat.textContent = '-';
            summaryPrice.textContent = '$0';
            summaryTotal.textContent = '$0';
            continueBtn.disabled = true;
        }
    }

    continueBtn.addEventListener('click', () => {
        if (!selectedSeat) return;

        // Store selected info in sessionStorage to pass to booking page
        const bookingData = {
            busId: busData._id,
            busName: busData.busName,
            busNumber: busData.busNumber,
            from: busData.from,
            to: busData.to,
            departureTime: busData.departureTime,
            travelDate: date,
            price: busData.price,
            seatNumber: selectedSeat
        };

        sessionStorage.setItem('pendingBooking', JSON.stringify(bookingData));
        window.location.href = 'booking.html';
    });
});
