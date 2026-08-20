document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const busesList = document.getElementById('buses-list');
    const loading = document.getElementById('loading');

    // Initial load all buses
    loadBuses();

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const from = document.getElementById('search-from').value;
        const to = document.getElementById('search-to').value;
        const date = document.getElementById('search-date').value;
        
        loadBuses(from, to, date);
    });

    async function loadBuses(from = '', to = '', date = '') {
        try {
            busesList.innerHTML = '';
            loading.classList.remove('d-none');

            let url = '/buses?';
            if (from) url += `from=${from}&`;
            if (to) url += `to=${to}&`;
            if (date) url += `travelDate=${date}&`;

            const data = await apiFetch(url);
            
            loading.classList.add('d-none');

            if (data.data.length === 0) {
                busesList.innerHTML = '<div class="col-12"><div class="alert alert-info">No buses found for this route/date.</div></div>';
                return;
            }

            data.data.forEach(bus => {
                const card = document.createElement('div');
                card.className = 'col-md-6 mb-4';
                card.innerHTML = `
                    <div class="card h-100 p-3">
                        <div class="d-flex justify-content-between border-bottom pb-2 mb-2">
                            <h5 class="mb-0 text-primary fw-bold">${bus.busName}</h5>
                            <span class="badge bg-secondary">${bus.busNumber}</span>
                        </div>
                        <div class="row mb-2">
                            <div class="col-5">
                                <p class="mb-0 text-muted small">From</p>
                                <h6 class="mb-0">${bus.from}</h6>
                                <small class="fw-bold">${bus.departureTime}</small>
                            </div>
                            <div class="col-2 text-center d-flex align-items-center justify-content-center">
                                <span>➔</span>
                            </div>
                            <div class="col-5 text-end">
                                <p class="mb-0 text-muted small">To</p>
                                <h6 class="mb-0">${bus.to}</h6>
                                <small class="fw-bold">${bus.arrivalTime}</small>
                            </div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <div>
                                <small class="text-muted d-block">Travel Date</small>
                                <strong>${bus.travelDate}</strong>
                            </div>
                            <div class="text-end">
                                <small class="text-muted d-block">Price</small>
                                <h5 class="text-success mb-0">$${bus.price}</h5>
                            </div>
                        </div>
                        <button class="btn btn-primary w-100 mt-3" onclick="selectSeats('${bus._id}', '${bus.travelDate}')">Select Seats</button>
                    </div>
                `;
                busesList.appendChild(card);
            });

        } catch (error) {
            loading.classList.add('d-none');
            showAlert(error.message, 'danger');
        }
    }
});

// Navigate to seat selection
function selectSeats(busId, date) {
    if (!isAuthenticated()) {
        alert('Please login to select seats and book a ticket.');
        window.location.href = 'login.html';
        return;
    }
    window.location.href = `seats.html?busId=${busId}&date=${date}`;
}
