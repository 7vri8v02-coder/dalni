/**
 * DALNI – Login Page
 */

Router.register('login', function(container) {
  // If already logged in, redirect
  if (Auth.isLoggedIn()) {
    const user = Auth.getCurrentUser();
    if (user.type === 'admin') {
      Router.navigate('admin');
    } else if (user.type === 'provider') {
      Router.navigate('dashboard');
    } else {
      Router.navigate('home');
    }
    return;
  }

  container.innerHTML = `
    <div class="auth-page">
      <div class="auth-container">
        <div class="auth-card">
          <!-- Logo -->
          <div class="auth-logo">
            <div class="logo-icon" style="width:52px;height:52px">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="logo-text">
              <span class="logo-ar" style="font-size:24px">دلّني</span>
              <span class="logo-en">DALNI</span>
            </div>
          </div>

          <h1 class="auth-title">مرحباً بعودتك!</h1>
          <p class="auth-subtitle">سجّل الدخول للمتابعة</p>

          <!-- Demo Accounts Info -->
          <div style="background:var(--primary-light);border-radius:var(--radius-md);padding:14px;margin-bottom:24px;font-size:13px;color:var(--primary)">
            <strong>حسابات تجريبية:</strong><br>
            👤 عميل: <code>client@dalni.com</code> / <code>client123</code><br>
            🔧 مقدم: <code>provider@dalni.com</code> / <code>provider123</code><br>
            🛡 مشرف: <code>admin@dalni.com</code> / <code>admin123</code>
          </div>

          <!-- Login Form -->
          <form id="login-form" novalidate>
            <div class="form-group">
              <label class="form-label" for="login-email">البريد الإلكتروني أو رقم الهاتف</label>
              <div class="input-with-icon">
                <i data-lucide="user" class="input-icon"></i>
                <input
                  type="text"
                  id="login-email"
                  class="form-control"
                  placeholder="أدخل بريدك الإلكتروني أو رقم هاتفك"
                  autocomplete="username"
                />
              </div>
              <div class="form-error hidden" id="email-error"></div>
            </div>

            <div class="form-group">
              <label class="form-label" for="login-password">كلمة المرور</label>
              <div class="input-with-icon">
                <i data-lucide="lock" class="input-icon"></i>
                <input
                  type="password"
                  id="login-password"
                  class="form-control"
                  placeholder="أدخل كلمة المرور"
                  autocomplete="current-password"
                />
              </div>
              <div class="form-error hidden" id="password-error"></div>
            </div>

            <div id="login-general-error" class="form-error hidden" style="margin-bottom:16px;padding:12px;background:var(--danger-light);border-radius:var(--radius-md)">
              <i data-lucide="alert-circle" style="width:16px;height:16px"></i>
              <span id="general-error-text"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-block btn-lg" id="login-btn">
              <i data-lucide="log-in"></i>
              تسجيل الدخول
            </button>
          </form>

          <div class="auth-divider">
            <span>أو</span>
          </div>

          <button class="btn btn-block" style="border:2px solid var(--border);color:var(--text-secondary)" disabled>
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
            تسجيل الدخول بـ Google (قريباً)
          </button>

          <div class="auth-link">
            ليس لديك حساب؟ <a href="#" data-route="register">إنشاء حساب جديد</a>
          </div>

          <div class="auth-link" style="margin-top:8px">
            <a href="#" style="color:var(--text-muted);font-size:12px">نسيت كلمة المرور؟</a>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    if (window.lucide) lucide.createIcons();

    const form = document.getElementById('login-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('login-email');
      const passwordInput = document.getElementById('login-password');
      const btn = document.getElementById('login-btn');
      const generalError = document.getElementById('login-general-error');
      const errorText = document.getElementById('general-error-text');

      // Reset errors
      generalError.classList.add('hidden');
      emailInput.classList.remove('error');
      passwordInput.classList.remove('error');

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      let hasError = false;

      if (!email) {
        emailInput.classList.add('error');
        hasError = true;
      }

      if (!password) {
        passwordInput.classList.add('error');
        hasError = true;
      }

      if (hasError) {
        showToast('يرجى ملء جميع الحقول المطلوبة', 'warning');
        return;
      }

      // Show loading
      btn.disabled = true;
      btn.innerHTML = '<div class="loader-spinner" style="width:20px;height:20px;border-width:3px"></div> جاري الدخول...';

      setTimeout(() => {
        const result = Auth.login(email, password);

        if (result.success) {
          Router._updateNavUI();
          showToast(`مرحباً ${result.user.name}! تم تسجيل الدخول بنجاح.`, 'success');

          setTimeout(() => {
            if (result.user.type === 'admin') {
              Router.navigate('admin');
            } else if (result.user.type === 'provider') {
              Router.navigate('dashboard');
            } else {
              Router.navigate('home');
            }
          }, 500);
        } else {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="log-in"></i> تسجيل الدخول';
          generalError.classList.remove('hidden');
          errorText.textContent = result.error;
          emailInput.classList.add('error');
          passwordInput.classList.add('error');
          if (window.lucide) lucide.createIcons();
        }
      }, 600);
    });
  }, 50);
});
