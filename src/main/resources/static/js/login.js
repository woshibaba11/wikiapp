const form = document.getElementById('loginForm');
const message = document.getElementById('message');
const loginBtn = document.getElementById('loginBtn');
const btnText = loginBtn.querySelector('.btn-text');
const spinner = loginBtn.querySelector('.spinner');
const togglePw = document.getElementById('togglePw');
const passwordInput = document.getElementById('password');

// Toggle password visibility
togglePw.addEventListener('click', () => {
    const isPw = passwordInput.type === 'password';
    passwordInput.type = isPw ? 'text' : 'password';
    togglePw.textContent = isPw ? '🙈' : '👁';
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (!username || !password) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    // UI loading state
    btnText.textContent = 'Signing in...';
    loginBtn.disabled = true;
    spinner.hidden = false;
    message.textContent = '';
    message.className = 'message';

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            showMessage('Login successful! Redirecting...', 'success');
            setTimeout(() => window.location.href = '/home', 800);
        } else if (response.status === 401) {
            window.location.href = '/login-error';
        } else {
            showMessage(data.message || 'Invalid credentials', 'error');
            resetButton();
        }
    } catch (err) {
        showMessage('Server error. Please try again.', 'error');
        resetButton();
    }
});

function showMessage(text, type) {
    message.textContent = text;
    message.className = 'message ' + type;
}

function resetButton() {
    loginBtn.disabled = false;
    btnText.textContent = 'Sign In';
    spinner.hidden = true;
}
