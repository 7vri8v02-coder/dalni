/**
 * DALNI – Register Page
 */

Router.register('register', function(container) {
  if (Auth.isLoggedIn()) {
    Router.navigate('home');
    return;
  }

  let selectedType = 'client';

  container.innerHTML = `
    <div class="auth-page" style="padding: 60px 24px">
      <div class="auth-container" style="max-width:580px">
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

          <h1 class="auth-title">إنشاء حساب جديد</h1>
          <p class="auth-subtitle">اختر نوع الحساب وأدخل بياناتك</p>

          <!-- Account Type -->
          <div class="account-type-grid" id="account-type-grid">
            <div class="account-type-card selected" id="type-client" data-type="client">
              <span class="account-type-icon">👤</span>
              <div class="account-type-name">عميل</div>
              <div class="account-type-desc">ابحث عن الخدمات وتواصل مع مقدميها</div>
            </div>
            <div class="account-type-card" id="type-provider" data-type="provider">
              <span class="account-type-icon">🔧</span>
              <div class="account-type-name">مقدم خدمة</div>
              <div class="account-type-desc">اعرض خدماتك وتواصل مع العملاء</div>
            </div>
          </div>

          <!-- Register Form -->
          <form id="register-form" novalidate>
            <!-- Common Fields -->
            <div class="form-group">
              <label class="form-label" for="reg-name">الاسم الكامل *</label>
              <div class="input-with-icon">
                <i data-lucide="user" class="input-icon"></i>
                <input type="text" id="reg-name" class="form-control" placeholder="أدخل اسمك الكامل" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="reg-phone">رقم الهاتف *</label>
              <div class="input-with-icon">
                <i data-lucide="phone" class="input-icon"></i>
                <input type="tel" id="reg-phone" class="form-control" placeholder="09xxxxxxxx" dir="ltr" style="text-align:right" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="reg-email">البريد الإلكتروني (اختياري)</label>
              <div class="input-with-icon">
                <i data-lucide="mail" class="input-icon"></i>
                <input type="email" id="reg-email" class="form-control" placeholder="example@email.com" dir="ltr" style="text-align:right" />
              </div>
            </div>

            <!-- Provider-specific fields -->
            <div id="provider-fields" style="display:none">
              <div style="border-top:1px solid var(--border-light);padding-top:20px;margin-top:4px;margin-bottom:20px">
                <div style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:16px;display:flex;align-items:center;gap:6px">
                  <i data-lucide="briefcase" style="width:16px;height:16px"></i>
                  بيانات الخدمة
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-specialty">التخصص أو المهنة *</label>
                <div class="input-with-icon">
                  <i data-lucide="wrench" class="input-icon"></i>
                  <input type="text" id="reg-specialty" class="form-control" placeholder="مثال: فني كهرباء، مدرس رياضيات..." />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-category">التصنيف *</label>
                <select id="reg-category" class="form-control">
                  <option value="">اختر التصنيف...</option>
                  ${DALNI_DATA.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-location">المنطقة/المدينة *</label>
                <select id="reg-location" class="form-control">
                  <option value="">اختر المنطقة...</option>
                  ${DALNI_DATA.locations.map(l => `<option value="${l}">${l}</option>`).join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-experience">سنوات الخبرة *</label>
                <div class="input-with-icon">
                  <i data-lucide="calendar" class="input-icon"></i>
                  <input type="number" id="reg-experience" class="form-control" placeholder="عدد سنوات الخبرة" min="1" max="50" />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-bio">نبذة عن خدماتك</label>
                <textarea id="reg-bio" class="form-control" rows="3" placeholder="اكتب وصفاً مختصراً عن خدماتك وخبرتك..." style="resize:vertical"></textarea>
              </div>
            </div>

            <!-- Password -->
            <div class="form-group">
              <label class="form-label" for="reg-password">كلمة المرور *</label>
              <div class="input-with-icon">
                <i data-lucide="lock" class="input-icon"></i>
                <input type="password" id="reg-password" class="form-control" placeholder="كلمة مرور قوية (6 أحرف على الأقل)" />
              </div>
            </div>

            <div id="register-error" class="form-error hidden" style="margin-bottom:16px;padding:12px;background:var(--danger-light);border-radius:var(--radius-md)">
              <i data-lucide="alert-circle" style="width:16px;height:16px"></i>
              <span id="register-error-text"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-block btn-lg" id="register-btn">
              <i data-lucide="user-plus"></i>
              إنشاء الحساب
            </button>
          </form>

          <div class="auth-link">
            لديك حساب بالفعل؟ <a href="#" data-route="login">تسجيل الدخول</a>
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    if (window.lucide) lucide.createIcons();

    // Account type toggle
    document.querySelectorAll('.account-type-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.account-type-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedType = card.dataset.type;

        const providerFields = document.getElementById('provider-fields');
        if (selectedType === 'provider') {
          providerFields.style.display = 'block';
          providerFields.style.animation = 'fadeInUp 0.3s ease';
        } else {
          providerFields.style.display = 'none';
        }
      });
    });

    // Form submit
    const form = document.getElementById('register-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('reg-name').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const password = document.getElementById('reg-password').value;
      const specialty = document.getElementById('reg-specialty')?.value.trim() || '';
      const category = document.getElementById('reg-category')?.value || '';
      const location = document.getElementById('reg-location')?.value || '';
      const experience = document.getElementById('reg-experience')?.value || '';
      const bio = document.getElementById('reg-bio')?.value.trim() || '';

      const errorEl = document.getElementById('register-error');
      const errorText = document.getElementById('register-error-text');
      errorEl.classList.add('hidden');

      // Validation
      if (!name) { showToast('يرجى إدخال الاسم الكامل', 'warning'); return; }
      if (!phone || phone.length < 9) { showToast('يرجى إدخال رقم هاتف صحيح', 'warning'); return; }
      if (!password || password.length < 6) { showToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل', 'warning'); return; }

      if (selectedType === 'provider') {
        if (!specialty) { showToast('يرجى إدخال تخصصك أو مهنتك', 'warning'); return; }
        if (!category) { showToast('يرجى اختيار التصنيف', 'warning'); return; }
        if (!location) { showToast('يرجى اختيار المنطقة', 'warning'); return; }
      }

      const btn = document.getElementById('register-btn');
      btn.disabled = true;
      btn.innerHTML = '<div class="loader-spinner" style="width:20px;height:20px;border-width:3px"></div> جاري الإنشاء...';

      setTimeout(() => {
        const result = Auth.register({
          name, phone, email, password,
          type: selectedType,
          specialty, category, location, experience, bio
        });

        if (result.success) {
          Router._updateNavUI();
          showToast(`مرحباً ${result.user.name}! تم إنشاء حسابك بنجاح.`, 'success');

          setTimeout(() => {
            if (result.user.type === 'provider') {
              Router.navigate('dashboard');
            } else {
              Router.navigate('home');
            }
          }, 600);
        } else {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="user-plus"></i> إنشاء الحساب';
          errorEl.classList.remove('hidden');
          errorText.textContent = result.error;
          if (window.lucide) lucide.createIcons();
        }
      }, 700);
    });
  }, 50);
});
