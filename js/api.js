// ── PawCare API helper ────────────────────────────────────────
const API = 'https://paw-care-backend.vercel.app/'; // UPDATE THIS to your actual Render URL after deployment

function getToken() { return localStorage.getItem('pawcare_token'); }
function setToken(t) { localStorage.setItem('pawcare_token', t); }
function clearToken() { localStorage.removeItem('pawcare_token'); }
function isLoggedIn() { return !!getToken(); }

function requireAuth() {
  if (!isLoggedIn()) { window.location.href = '/pages/login.html'; }
}
function requireGuest() {
  if (isLoggedIn()) { window.location.href = '/pages/dashboard.html'; }
}

async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(API + path, { ...options, headers });
  if (res.status === 401) { clearToken(); window.location.href = '/pages/login.html'; }
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || 'Request failed');
  return data;
}

function showAlert(elId, message, type = 'error') {
  const el = document.getElementById(elId);
  if (!el) return;
  el.className = `alert alert-${type}`;
  el.textContent = message;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 4000);
}

function logout() {
  clearToken();
  window.location.href = '/index.html';
}

// Render navbar links based on auth state
function renderNav() {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  if (isLoggedIn()) {
    links.innerHTML = `
      <a href="/pages/dashboard.html">Dashboard</a>
      <a href="/pages/pets.html">My Pets</a>
      <a href="/pages/reminders.html">Reminders</a>
      <a href="/pages/profile.html">Profile</a>
      <button onclick="logout()">Logout</button>`;
  } else {
    links.innerHTML = `
      <a href="/index.html">Home</a>
      <a href="/pages/login.html">Login</a>
      <a href="/pages/register.html">Register</a>`;
  }
}
