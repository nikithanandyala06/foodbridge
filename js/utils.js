// =============================================
// FOODBRIDGE - Utility Functions
// =============================================

// ---------- Toast Notifications ----------
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container') ||
    (() => {
      const c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    })();

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-text">${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.remove(); }, duration);
}

// ---------- Modal ----------
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

// ---------- Loading ----------
function showLoading(msg = 'Loading...') {
  let el = document.getElementById('loading-overlay');
  if (!el) {
    el = document.createElement('div');
    el.id = 'loading-overlay';
    el.className = 'loading-overlay';
    el.innerHTML = `<div class="spinner"></div><div style="color:var(--text2);font-size:14px">${msg}</div>`;
    document.body.appendChild(el);
  }
  el.classList.remove('hidden');
}

function hideLoading() {
  const el = document.getElementById('loading-overlay');
  if (el) el.classList.add('hidden');
}

// ---------- Status Badge ----------
function statusBadge(status) {
  const labels = {
    pending: 'Pending',
    accepted: 'Accepted',
    'in-delivery': 'In Delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  };
  return `<span class="badge badge-${status}">${labels[status] || status}</span>`;
}

// ---------- Status Timeline ----------
function statusTimeline(current) {
  const steps = ['pending', 'accepted', 'in-delivery', 'delivered'];
  const labels = ['Pending', 'Accepted', 'In Delivery', 'Delivered'];
  const icons = ['⏳', '✅', '🚗', '🎉'];
  const idx = steps.indexOf(current);

  return `
    <div class="status-timeline">
      ${steps.map((s, i) => `
        <div class="timeline-step ${i < idx ? 'done' : ''} ${i === idx ? 'active' : ''}">
          <div class="timeline-dot">${icons[i]}</div>
          <div class="timeline-label">${labels[i]}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// ---------- Format Date ----------
function formatDate(ts) {
  if (!ts) return 'N/A';
  const d = new Date(ts);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ---------- Relative Time ----------
function relativeTime(ts) {
  if (!ts) return '';
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ---------- Geolocation ----------
function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => reject(err),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

// ---------- Set active nav ----------
function setActiveNav(id) {
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

// ---------- Empty state html ----------
function emptyState(icon, title, desc) {
  return `
    <div class="empty-state">
      <div class="empty-icon">${icon}</div>
      <h4>${title}</h4>
      <p>${desc}</p>
    </div>
  `;
}

// ---------- Role label ----------
function roleLabel(role) {
  const map = { donor: '🧑‍🤝‍🧑 Donor', ngo: '🏢 NGO', volunteer: '🚴 Volunteer' };
  return map[role] || role;
}
