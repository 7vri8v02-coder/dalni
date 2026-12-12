/**
 * DALNI – Provider Dashboard Page
 */

Router.register('dashboard', function(container) {
  const user = Auth.getCurrentUser();

  if (!user) {
    Router.navigate('login');
    return;
  }

  if (user.type === 'admin') {
    Router.navigate('admin');
    return;
  }

  // Find provider data if provider type
  const provider = user.type === 'provider'
    ? DALNI_DATA.providers.find(p => p.id === user.providerId || p.phone === user.phone)
    : null;

  let activeTab = 'overview';

  function renderContent() {
    const content = document.getElementById('dashboard-main-content');
    if (!content) return;

    if (activeTab === 'overview') {
      content.innerHTML = `
        <div class="stats-cards-row">
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#EBF3FF;color:var(--primary)"><i data-lucide="eye"></i></div>
            <div>
              <div class="stat-card-value">245</div>
              <div class="stat-card-label">مشاهدات الملف</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#D1FAE5;color:var(--success)"><i data-lucide="phone-call"></i></div>
            <div>
              <div class="stat-card-value">38</div>
              <div class="stat-card-label">طلبات تواصل</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#FEF3C7;color:var(--accent)"><i data-lucide="star"></i></div>
            <div>
              <div class="stat-card-value">${provider ? provider.rating : '—'}</div>
              <div class="stat-card-label">متوسط التقييم</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#EDE9FE;color:#7C3AED"><i data-lucide="message-square"></i></div>
            <div>
              <div class="stat-card-value">${provider ? provider.reviewCount : 0}</div>
              <div class="stat-card-label">عدد التقييمات</div>
            </div>
          </div>
        </div>

        <!-- Profile Preview -->
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="user"></i> ملفك الشخصي</div>
            ${provider ? `<button class="btn btn-outline btn-sm" onclick="navigateToProvider('${provider.id}')">
              <i data-lucide="external-link"></i> عرض الملف
            </button>` : ''}
          </div>
          <div class="dashboard-section-body">
            ${provider ? `
              <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
                <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,${provider.avatarColor},${provider.avatarColor}cc);display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:24px;flex-shrink:0">${provider.initials}</div>
                <div>
                  <div style="font-size:18px;font-weight:700;color:var(--text-primary)">${provider.name}</div>
                  <div style="font-size:14px;color:var(--primary);margin:4px 0">${provider.specialty}</div>
                  <div style="display:flex;gap:12px;flex-wrap:wrap">
                    <span style="font-size:13px;color:var(--text-secondary)">📍 ${provider.location}</span>
                    <span style="font-size:13px;color:var(--text-secondary)">📞 ${provider.phone}</span>
                    <span class="badge ${provider.available ? 'badge-success' : 'badge-warning'}">${provider.available ? 'متاح' : 'غير متاح'}</span>
                  </div>
                </div>
              </div>
            ` : `
              <div style="text-align:center;padding:20px">
                <p style="color:var(--text-secondary)">لم يتم ربط حساب بمقدم خدمة بعد. <a href="#" data-route="register" style="color:var(--primary)">أكمل بيانات الخدمة</a></p>
              </div>
            `}
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="activity"></i> النشاط الأخير</div>
          </div>
          <div class="dashboard-section-body">
            ${[
              { icon: 'phone', text: 'طلب تواصل من عبدالرحمن أحمد', time: 'منذ ساعتين', color: 'var(--success)' },
              { icon: 'star', text: 'تقييم جديد: ⭐⭐⭐⭐⭐ من محمد سليمان', time: 'منذ 5 ساعات', color: 'var(--accent)' },
              { icon: 'eye', text: '12 مشاهدة جديدة على ملفك اليوم', time: 'اليوم', color: 'var(--primary)' },
              { icon: 'message-circle', text: 'استفسار عبر الواتساب من أم كلثوم', time: 'أمس', color: '#25D366' }
            ].map(item => `
              <div style="display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border-light)">
                <div style="width:40px;height:40px;border-radius:50%;background:${item.color}20;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:${item.color}">
                  <i data-lucide="${item.icon}" style="width:18px;height:18px"></i>
                </div>
                <div style="flex:1">
                  <div style="font-size:14px;color:var(--text-primary)">${item.text}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${item.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    else if (activeTab === 'profile') {
      content.innerHTML = `
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="user-cog"></i> تعديل البيانات الشخصية</div>
          </div>
          <div class="dashboard-section-body">
            <form id="profile-form">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:0">
                <div class="form-group">
                  <label class="form-label">الاسم الكامل</label>
                  <input type="text" class="form-control" value="${user.name}" id="edit-name" />
                </div>
                <div class="form-group">
                  <label class="form-label">رقم الهاتف</label>
                  <input type="tel" class="form-control" value="${user.phone}" id="edit-phone" dir="ltr" style="text-align:right" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">البريد الإلكتروني</label>
                <input type="email" class="form-control" value="${user.email || ''}" id="edit-email" dir="ltr" style="text-align:right" />
              </div>
              ${provider ? `
                <div class="form-group">
                  <label class="form-label">التخصص</label>
                  <input type="text" class="form-control" value="${provider.specialty}" id="edit-specialty" />
                </div>
                <div class="form-group">
                  <label class="form-label">المنطقة</label>
                  <select class="form-control" id="edit-location">
                    ${DALNI_DATA.locations.map(l => `<option value="${l}" ${l === provider.location ? 'selected' : ''}>${l}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">نبذة عن الخدمات</label>
                  <textarea class="form-control" rows="4" id="edit-bio" style="resize:vertical">${provider.bio}</textarea>
                </div>
                <div class="form-group">
                  <label class="form-label">الحالة</label>
                  <div style="display:flex;gap:12px">
                    <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:14px">
                      <input type="radio" name="available" value="true" ${provider.available ? 'checked' : ''} />
                      متاح للعمل
                    </label>
                    <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:14px">
                      <input type="radio" name="available" value="false" ${!provider.available ? 'checked' : ''} />
                      غير متاح حالياً
                    </label>
                  </div>
                </div>
              ` : ''}
              <button type="submit" class="btn btn-primary">
                <i data-lucide="save"></i> حفظ التغييرات
              </button>
            </form>
          </div>
        </div>
      `;

      document.getElementById('profile-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('تم حفظ البيانات بنجاح!', 'success');
      });
    }

    else if (activeTab === 'requests') {
      const requests = [
        { name: 'عبدالرحمن أحمد', service: 'تمديد كهربائي منزلي', date: '2026-11-18', status: 'جديد', phone: '0944567890' },
        { name: 'ميساء خالد', service: 'صيانة وأعطال كهربائية', date: '2026-11-15', status: 'مكتمل', phone: '0955678901' },
        { name: 'الفاضل محمد', service: 'تركيب إنارة', date: '2026-11-10', status: 'مكتمل', phone: '0966789012' }
      ];

      content.innerHTML = `
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="inbox"></i> طلبات الخدمة</div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>العميل</th>
                  <th>الخدمة المطلوبة</th>
                  <th>التاريخ</th>
                  <th>الحالة</th>
                  <th>التواصل</th>
                </tr>
              </thead>
              <tbody>
                ${requests.map(r => `
                  <tr>
                    <td><strong>${r.name}</strong></td>
                    <td>${r.service}</td>
                    <td style="color:var(--text-muted)">${r.date}</td>
                    <td>
                      <span class="badge ${r.status === 'جديد' ? 'badge-primary' : 'badge-success'}">${r.status}</span>
                    </td>
                    <td>
                      <button class="btn btn-outline btn-sm" onclick="callProvider('${r.phone}')">
                        <i data-lucide="phone"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    if (window.lucide) lucide.createIcons();
  }

  container.innerHTML = `
    <div class="dashboard-page">
      <div class="container">
        <div class="dashboard-layout">

          <!-- Sidebar -->
          <aside class="dashboard-sidebar">
            <div class="dashboard-user-info">
              <div class="avatar avatar-lg" style="background:linear-gradient(135deg,var(--primary),var(--primary-dark))">
                ${getInitials(user.name)}
              </div>
              <div class="dashboard-user-name">${user.name}</div>
              <div class="dashboard-user-role">${user.type === 'provider' ? 'مقدم خدمة' : 'عميل'}</div>
            </div>

            <div class="dashboard-nav-item active" data-tab="overview">
              <i data-lucide="layout-dashboard"></i> الرئيسية
            </div>
            <div class="dashboard-nav-item" data-tab="profile">
              <i data-lucide="user-cog"></i> البيانات الشخصية
            </div>
            ${user.type === 'provider' ? `
              <div class="dashboard-nav-item" data-tab="requests">
                <i data-lucide="inbox"></i> طلبات الخدمة
              </div>
            ` : ''}
            <div class="dashboard-nav-item" data-tab="settings">
              <i data-lucide="settings"></i> الإعدادات
            </div>
            <div style="border-top:1px solid var(--border-light);margin-top:12px;padding-top:12px">
              <div class="dashboard-nav-item" id="dash-logout" style="color:var(--danger)">
                <i data-lucide="log-out"></i> تسجيل الخروج
              </div>
            </div>
          </aside>

          <!-- Content -->
          <div class="dashboard-content" id="dashboard-main-content">
          </div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    // Initial render
    renderContent();

    // Tab switching
    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-tab]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeTab = tab.dataset.tab;
        renderContent();
      });
    });

    // Logout
    document.getElementById('dash-logout')?.addEventListener('click', () => {
      Auth.logout();
      Router._updateNavUI();
      showToast('تم تسجيل الخروج بنجاح', 'success');
      Router.navigate('home');
    });

    if (window.lucide) lucide.createIcons();
  }, 50);
});
