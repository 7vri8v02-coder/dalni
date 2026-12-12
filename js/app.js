/**
 * DALNI – Main Application Entry Point
 * Initializes auth, router, navbar, and global utilities
 */

// ========== TOAST SYSTEM ==========
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = {
    success: 'check-circle',
    error: 'x-circle',
    warning: 'alert-triangle',
    info: 'info'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" class="toast-icon"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }
});

// ========== MOBILE MENU ==========
document.addEventListener('click', (e) => {
  const toggle = document.getElementById('mobile-menu-toggle');
  const menu = document.getElementById('mobile-menu');

  if (toggle && toggle.contains(e.target)) {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  } else if (menu && !menu.contains(e.target)) {
    toggle?.classList.remove('open');
    menu?.classList.remove('open');
  }
});

// ========== GLOBAL LINK HANDLER ==========
document.addEventListener('click', (e) => {
  // Handle data-route links
  const routeLink = e.target.closest('[data-route]');
  if (routeLink) {
    e.preventDefault();
    const route = routeLink.dataset.route;
    Router.navigate(route);

    // Close mobile menu
    document.getElementById('mobile-menu-toggle')?.classList.remove('open');
    document.getElementById('mobile-menu')?.classList.remove('open');
  }
});

// ========== USER DROPDOWN ==========
document.addEventListener('click', (e) => {
  const avatarBtn = document.getElementById('user-avatar-btn');
  const dropdown = document.getElementById('user-dropdown');

  if (avatarBtn && avatarBtn.contains(e.target)) {
    dropdown?.classList.toggle('hidden');
  } else if (dropdown && !dropdown.contains(e.target)) {
    dropdown?.classList.add('hidden');
  }
});

// ========== LOGOUT BUTTON ==========
document.addEventListener('click', (e) => {
  if (e.target.closest('#logout-btn')) {
    e.preventDefault();
    Auth.logout();
    Router._updateNavUI();
    showToast('تم تسجيل الخروج بنجاح', 'success');
    Router.navigate('home');
  }
});

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('user-dropdown')?.classList.add('hidden');
    document.getElementById('mobile-menu')?.classList.remove('open');
    document.getElementById('mobile-menu-toggle')?.classList.remove('open');
  }
});

// ========== INITIALIZE ==========
(function init() {
  // Initialize auth (create default users)
  Auth.init();

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Initialize Router (this renders the first page)
  Router.init();

  // Show welcome message on first visit
  if (!localStorage.getItem('dalni_visited')) {
    localStorage.setItem('dalni_visited', '1');
    setTimeout(() => {
      showToast('مرحباً بك في دلّني! 👋', 'success');
    }, 1000);
  }

  console.log('%c دلّني – DALNI v1.0 ', 'background:#1D6FE8;color:white;font-size:16px;padding:4px 12px;border-radius:4px');
  console.log('%c منصة رقمية لربط مقدمي الخدمات بالعملاء – شندي، ولاية نهر النيل، السودان ', 'color:#1D6FE8');
  console.log('حسابات تجريبية:');
  console.log('  عميل: client@dalni.com / client123');
  console.log('  مقدم: provider@dalni.com / provider123');
  console.log('  مشرف: admin@dalni.com / admin123');
})();
