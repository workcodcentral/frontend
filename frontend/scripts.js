// ==============================
// LOGIN FORM
// ==============================
document.getElementById('loginForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = document.querySelector('#loginForm input[type="email"]');
    const passwordInput = document.querySelector('#loginForm input[type="password"]');

    if (!emailInput || !passwordInput) {
        console.error('Required form fields not found');
        return;
    }

    const email = emailInput.value;
    const password = passwordInput.value;

    fetch('https://admin-215a.onrender.com/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                window.location.href = '/dashboard.html';
            } else {
                alert('Login failed: ' + data.message);
            }
        })
        .catch(err => console.error('Login error:', err));
});

// ==============================
// SIGNUP FORM
// ==============================
const signupForm = document.getElementById('signupForm');
signupForm?.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = signupForm.querySelector('input[type="text"]').value;
    const email = signupForm.querySelector('input[type="email"]').value;
    const passwords = signupForm.querySelectorAll('input[type="password"]');
    const password = passwords[0].value;
    const confirmPassword = passwords[1].value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    fetch('https://admin-215a.onrender.com/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert('✅ Account created successfully! Please login.');
                window.location.href = '/login.html';
            } else {
                alert('❌ Signup failed: ' + data.message);
            }
        })
        .catch(err => {
            console.error('Signup error:', err);
            alert('Signup error occurred');
        });
});

// ==============================
// CHECK LOGGED-IN USER
// ==============================
window.addEventListener('load', function () {
    fetch('https://admin-215a.onrender.com/api/user-info')
        .then(res => res.json())
        .then(data => {
            if (data.success && data.user) {
                const userNameEl = document.getElementById('userName');
                if (userNameEl) userNameEl.textContent = 'Welcome, ' + data.user.name;
            } else {
                if (window.location.pathname !== '/login.html') {
                    window.location.href = '/login.html';
                }
            }
        })
        .catch(err => console.error('User check error:', err));
});

// ==============================
// FILE DOWNLOAD TOGGLE
// ==============================
const downloadBtn = document.getElementById('downloadBtn');
downloadBtn?.addEventListener('click', function () {
    const downloadSection = document.getElementById('downloadSection');
    if (!downloadSection) return;

    downloadSection.style.display = downloadSection.style.display === 'none' ? 'block' : 'none';
    if (downloadSection.style.display === 'block') loadFiles();
});

// ==============================
// LOAD FILES
// ==============================
function loadFiles() {
    fetch('https://admin-215a.onrender.com/api/files')
        .then(res => res.json())
        .then(data => {
            const filesList = document.getElementById('filesList');
            if (!filesList) return;

            filesList.innerHTML = '';
            if (data.success && Array.isArray(data.files) && data.files.length > 0) {
                data.files.forEach(file => {
                    const div = document.createElement('div');
                    div.className = 'file-item';
                    div.innerHTML = `
                        <span>${file.name}</span>
                        <a href="https://admin-215a.onrender.com/api/download/${file.id}" class="downloadlink">Download</a>
                    `;
                    filesList.appendChild(div);
                });
            } else {
                filesList.innerHTML = '<p>No files found</p>';
            }
        })
        .catch(err => console.error('Error loading files:', err));
}

// ==============================
// UPLOAD TOGGLE
// ==============================
const submitBtn = document.getElementById('submitBtn');
submitBtn?.addEventListener('click', function () {
    const uploadSection = document.getElementById('uploadSection');
    if (uploadSection) uploadSection.style.display = uploadSection.style.display === 'none' ? 'block' : 'none';
});

// ==============================
// UPLOAD FILE
// ==============================
const uploadFileBtn = document.getElementById('uploadFileBtn');
uploadFileBtn?.addEventListener('click', function () {
    const fileInput = document.getElementById('fileInput');
    if (!fileInput || !fileInput.files[0]) {
        alert('Please select a file');
        return;
    }

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    fetch('https://admin-215a.onrender.com/api/upload', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            const statusEl = document.getElementById('uploadStatus');
            if (statusEl) statusEl.textContent = data.success ? 'File uploaded successfully!' : 'Upload failed: ' + data.message;
            if (data.success) fileInput.value = '';
        })
        .catch(err => console.error('Upload error:', err));
});

// ==============================
// LOGOUT BUTTON
// ==============================
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn?.addEventListener('click', function () {
    fetch('https://admin-215a.onrender.com/api/logout', { method: 'POST' })
        .then(res => res.json())
        .then(() => window.location.href = '/login.html')
        .catch(err => console.error('Logout error:', err));
});
