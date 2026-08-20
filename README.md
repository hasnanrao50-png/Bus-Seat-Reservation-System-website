# Bus Seat Reservation System

A complete, professional, and fully functional Bus Seat Reservation System Web Application built with the MERN stack (MongoDB, Express.js, Node.js) + Vanilla JavaScript frontend.

## Features

- **User Authentication:** Registration and Login with JWT and bcrypt.
- **Search Buses:** Search available buses by source, destination, and date.
- **Seat Selection:** Interactive seat layout (38 seats). Visual representation of available, reserved, and selected seats.
- **Booking System:** Book seats, view bookings, and cancel reservations. Prevents double-booking via server-side validations.
- **Admin Dashboard:** Manage users, buses, and bookings. View system statistics.

## Technology Stack

- **Frontend:** HTML5, CSS3, Bootstrap 5, Vanilla JS, Fetch API
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Security:** JWT, bcrypt

## Project Structure
- `frontend/` - UI, HTML, CSS, Vanilla JS
- `backend/` - Node.js APIs, Mongoose Models, Controllers, Middleware

## Installation Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on `mongodb://127.0.0.1:27017`

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory.
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file in the `backend` folder (already provided) with your `MONGO_URI` and `JWT_SECRET`.
4. Run the seed script to create the initial Admin account:
   ```bash
   npm run seed
   ```
   **Admin Credentials:**
   - Email: `admin@example.com`
   - Password: `adminpassword`
5. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

The frontend consists of plain HTML/CSS/JS files. You can serve them using any local development server such as VS Code Live Server extension.

1. Open the project in VS Code.
2. Right-click on `frontend/index.html` and select **Open with Live Server**.

### 3. Testing

1. Login as Admin using the seeded credentials. Add a few buses from the Admin panel.
2. Logout and register a new standard user.
3. Search for the buses you added and proceed to book a seat.
4. Try to book an already reserved seat to verify it cannot be booked.
5. Go to "My Bookings" to view your booking and cancel it to see the seat become available again.
