document.addEventListener('DOMContentLoaded', () => {
    // If already logged in, redirect to home
    if (isAuthenticated() && (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html'))) {
        window.location.href = 'index.html';
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('login-btn');
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                btn.disabled = true;
                btn.textContent = 'Logging in...';
                
                const data = await apiFetch('/auth/login', {
                    method: 'POST',
                    body: JSON.stringify({ email, password })
                });

                setToken(data.token);
                setUser(data.user);
                
                // Redirect based on role
                if (data.user.role === 'admin') {
                    window.location.href = 'admin/dashboard.html';
                } else {
                    window.location.href = 'index.html';
                }
            } catch (error) {
                showAlert(error.message, 'danger');
                btn.disabled = false;
                btn.textContent = 'Login';
            }
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('register-btn');
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                showAlert('Passwords do not match', 'danger');
                return;
            }

            try {
                btn.disabled = true;
                btn.textContent = 'Registering...';
                
                const data = await apiFetch('/auth/register', {
                    method: 'POST',
                    body: JSON.stringify({ name, email, phone, password })
                });

                setToken(data.token);
                setUser(data.user);
                window.location.href = 'index.html';
            } catch (error) {
                showAlert(error.message, 'danger');
                btn.disabled = false;
                btn.textContent = 'Register';
            }
        });
    }
});
