/**
 * DALNI – Router Module
 * SPA client-side routing system
 */

const Router = {
  routes: {},
  currentRoute: null,

  register(name, renderFn) {
    this.routes[name] = renderFn;
  },

  navigate(route, params = {}) {
    if (!this.routes[route]) {
      console.warn(`Route not found: ${route}`);
      this.navigate('home');
      return;
    }

    // Update URL hash
    window.location.hash = params.id ? `#${route}/${params.id}` : `#${route}`;

    this.currentRoute = route;
    this._render(route, params);
    this._updateNavActive(route);
    this._updateNavUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  _render(route, params) {
    const app = document.getElementById('app');
    app.innerHTML = '<div class="page-loader"><div class="loader-spinner"></div></div>';

    setTimeout(() => {
      app.innerHTML = '';
      const pageEl = document.createElement('div');
      pageEl.className = 'page-enter';
      app.appendChild(pageEl);
      this.routes[route](pageEl, params);
      // Re-init Lucide icons
      if (window.lucide) lucide.createIcons();
    }, 100);
  },

  _updateNavActive(route) {
    document.querySelectorAll('[data-route]').forEach(el => {
      el.classList.toggle('active', el.dataset.route === route);
    });
  },

  _updateNavUI() {
    const user = Auth.getCurrentUser();
    const authButtons = document.getElementById('nav-auth');
    const userMenu = document.getElementById('nav-user');
    const mobileLogin = document.getElementById('mobile-login');
    const mobileRegister = document.getElementById('mobile-register');
    const dashboardLink = document.getElementById('dashboard-link');
    const adminLink = document.getElementById('admin-link');

    if (user) {
      authButtons && authButtons.classList.add('hidden');
      userMenu && userMenu.classList.remove('hidden');
      mobileLogin && (mobileLogin.style.display = 'none');
      mobileRegister && (mobileRegister.style.display = 'none');

      const initials = getInitials(user.name);
      const avatarEl = document.getElementById('user-avatar-initials');
      if (avatarEl) avatarEl.textContent = initials;

      const nameEl = document.getElementById('dropdown-user-name');
      if (nameEl) nameEl.textContent = user.name;

      const roleEl = document.getElementById('dropdown-user-role');
      if (roleEl) {
        const roles = { admin: 'مشرف', provider: 'مقدم خدمة', client: 'عميل' };
        roleEl.textContent = roles[user.type] || 'عميل';
      }

      if (dashboardLink) {
        if (user.type === 'admin') {
          dashboardLink.style.display = 'none';
        } else {
          dashboardLink.style.display = '';
        }
      }

      if (adminLink) {
        adminLink.style.display = user.type === 'admin' ? '' : 'none';
      }

    } else {
      authButtons && authButtons.classList.remove('hidden');
      userMenu && userMenu.classList.add('hidden');
      mobileLogin && (mobileLogin.style.display = '');
      mobileRegister && (mobileRegister.style.display = '');
    }
  },

  parseHash() {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return { route: 'home', params: {} };

    const parts = hash.split('/');
    const route = parts[0] || 'home';
    const id = parts[1] || null;
    return { route, params: id ? { id } : {} };
  },

  init() {
    // Handle hash changes
    window.addEventListener('hashchange', () => {
      const { route, params } = this.parseHash();
      this._render(route, params);
      this._updateNavActive(route);
      this._updateNavUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Initial route
    const { route, params } = this.parseHash();
    this.currentRoute = route;
    this._render(route, params);
    this._updateNavActive(route);
    this._updateNavUI();
  }
};

// Global navigation helpers
function navigateTo(route, params = {}) {
  Router.navigate(route, params);
}

function navigateToProvider(id) {
  Router.navigate('provider-detail', { id });
}

function navigateToCategory(categoryId) {
  Router.navigate('providers', { category: categoryId });
}

function callProvider(phone) {
  window.location.href = `tel:${phone}`;
}

function whatsappProvider(phone, name) {
  const msg = encodeURIComponent(`مرحباً ${name}، رأيت ملفك على موقع دلّني وأرغب في الاستفسار عن خدماتك.`);
  window.open(`https://wa.me/249${phone.replace(/^0/, '')}?text=${msg}`, '_blank');
}
