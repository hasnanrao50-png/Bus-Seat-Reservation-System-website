const API_URL = 'http://localhost:5000/api';

// Set token in localStorage
const setToken = (token) => localStorage.setItem('token', token);
const getToken = () => localStorage.getItem('token');
const removeToken = () => localStorage.removeItem('token');

// Set user in localStorage
const setUser = (user) => localStorage.setItem('user', JSON.stringify(user));
const getUser = () => JSON.parse(localStorage.getItem('user'));
const removeUser = () => localStorage.removeItem('user');

const isAuthenticated = () => !!getToken();
const isAdmin = () => {
    const user = getUser();
    return user && user.role === 'admin';
};

// Common fetch wrapper
const apiFetch = async (url, options = {}) => {
    const token = getToken();
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_URL}${url}`, {
            ...options,
            headers
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Something went wrong');
        }

        return data;
    } catch (error) {
        throw error;
    }
};

// UI Helpers
const showAlert = (message, type = 'danger', containerId = 'alert-container') => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    
    setTimeout(() => {
        container.innerHTML = '';
    }, 5000);
};

// Navbar setup based on auth status
const setupNavbar = () => {
    const navAuth = document.getElementById('nav-auth');
    if (!navAuth) return;

    if (isAuthenticated()) {
        const user = getUser();
        let links = `
            <li class="nav-item">
                <a class="nav-link" href="my-bookings.html">My Bookings</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="profile.html">Profile</a>
            </li>
        `;
        
        if (isAdmin()) {
            links += `
                <li class="nav-item">
                    <a class="nav-link text-warning" href="admin/dashboard.html">Admin Dashboard</a>
                </li>
            `;
        }

        links += `
            <li class="nav-item">
                <a class="nav-link text-danger" href="#" id="logout-btn">Logout</a>
            </li>
        `;
        
        navAuth.innerHTML = links;

        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            removeToken();
            removeUser();
            window.location.href = 'login.html';
        });
    } else {
        navAuth.innerHTML = `
            <li class="nav-item">
                <a class="nav-link" href="login.html">Login</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="register.html">Register</a>
            </li>
        `;
    }
};

document.addEventListener('DOMContentLoaded', setupNavbar);
