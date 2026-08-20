document.addEventListener('DOMContentLoaded', () => {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    const bookingDataStr = sessionStorage.getItem('pendingBooking');
    if (!bookingDataStr) {
        window.location.href = 'buses.html';
        return;
    }

    const bookingData = JSON.parse(bookingDataStr);

    // Populate user info automatically if possible
    const user = getUser();
    document.getElementById('pass-name').value = user.name;
    // Assuming phone is saved in user or can be manually entered. Let's leave empty if not.

    // Populate UI
    document.getElementById('b-busName').textContent = bookingData.busName;
    document.getElementById('b-busNumber').textContent = bookingData.busNumber;
    document.getElementById('b-from').textContent = bookingData.from;
    document.getElementById('b-to').textContent = bookingData.to;
    document.getElementById('b-date').textContent = bookingData.travelDate;
    document.getElementById('b-time').textContent = bookingData.departureTime;
    document.getElementById('b-seat').textContent = bookingData.seatNumber;
    document.getElementById('b-price').textContent = `$${bookingData.price}`;

    const form = document.getElementById('booking-form');
    const confirmBtn = document.getElementById('confirm-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const passName = document.getElementById('pass-name').value;
        const passPhone = document.getElementById('pass-phone').value;

        try {
            confirmBtn.disabled = true;
            confirmBtn.textContent = 'Processing...';

            const payload = {
                busId: bookingData.busId,
                seatNumber: bookingData.seatNumber,
                passengerName: passName,
                phone: passPhone,
                travelDate: bookingData.travelDate
            };

            const res = await apiFetch('/bookings', {
                method: 'POST',
                body: JSON.stringify(payload)
            });

            // Success
            sessionStorage.removeItem('pendingBooking');
            document.getElementById('modal-booking-id').textContent = res.data.bookingId;
            
            const modal = new bootstrap.Modal(document.getElementById('successModal'));
            modal.show();

        } catch (error) {
            showAlert(error.message, 'danger');
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Confirm Booking';
        }
    });
});
