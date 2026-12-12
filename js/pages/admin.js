/**
 * DALNI – Admin Panel Page
 */

Router.register('admin', function(container) {
  const user = Auth.getCurrentUser();

  if (!user || user.type !== 'admin') {
    showToast('يجب تسجيل الدخول كمشرف للوصول إلى هذه الصفحة', 'error');
    Router.navigate('login');
    return;
  }

  let activeSection = 'overview';

  function renderSection() {
    const content = document.getElementById('admin-content');
    if (!content) return;

    if (activeSection === 'overview') {
      const totalUsers = Auth.getUsers().length;
      const totalProviders = DALNI_DATA.providers.length;
      const totalCategories = DALNI_DATA.categories.length;
      const availableProviders = DALNI_DATA.providers.filter(p => p.available).length;

      content.innerHTML = `
        <div class="stats-cards-row">
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#EBF3FF;color:var(--primary)"><i data-lucide="users"></i></div>
            <div>
              <div class="stat-card-value">${totalUsers}</div>
              <div class="stat-card-label">إجمالي المستخدمين</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#D1FAE5;color:var(--success)"><i data-lucide="briefcase"></i></div>
            <div>
              <div class="stat-card-value">${totalProviders}</div>
              <div class="stat-card-label">مقدمو الخدمات</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#FEF3C7;color:var(--accent)"><i data-lucide="grid-3x3"></i></div>
            <div>
              <div class="stat-card-value">${totalCategories}</div>
              <div class="stat-card-label">التصنيفات</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-card-icon" style="background:#D1FAE5;color:var(--success)"><i data-lucide="check-circle"></i></div>
            <div>
              <div class="stat-card-value">${availableProviders}</div>
              <div class="stat-card-label">متاحون حالياً</div>
            </div>
          </div>
        </div>

        <!-- Quick Stats by Category -->
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="bar-chart-3"></i> إحصاءات التصنيفات</div>
          </div>
          <div class="dashboard-section-body">
            ${DALNI_DATA.categories.map(cat => {
              const count = DALNI_DATA.providers.filter(p => p.category === cat.id).length;
              const percent = Math.round((count / DALNI_DATA.providers.length) * 100);
              return `
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
                  <div style="width:140px;font-size:13px;font-weight:600;color:var(--text-secondary);flex-shrink:0;text-align:right">${cat.name}</div>
                  <div style="flex:1;height:8px;background:var(--border-light);border-radius:4px;overflow:hidden">
                    <div style="height:100%;width:${percent}%;background:${cat.color};border-radius:4px;transition:width 0.5s ease"></div>
                  </div>
                  <div style="font-size:13px;font-weight:700;color:var(--text-primary);min-width:50px">${count} (${percent}%)</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    else if (activeSection === 'providers') {
      content.innerHTML = `
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="users"></i> إدارة مقدمي الخدمات</div>
            <div style="display:flex;gap:8px">
              <input type="text" id="admin-search-providers" class="form-control" style="width:200px;padding:8px 12px;font-size:13px" placeholder="بحث..." />
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>التخصص</th>
                  <th>المنطقة</th>
                  <th>التقييم</th>
                  <th>الحالة</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody id="providers-table-body">
                ${DALNI_DATA.providers.map(p => `
                  <tr data-provider-row="${p.id}">
                    <td>
                      <div style="display:flex;align-items:center;gap:10px">
                        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,${p.avatarColor},${p.avatarColor}cc);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:13px;flex-shrink:0">${p.initials}</div>
                        <strong>${p.name}</strong>
                      </div>
                    </td>
                    <td>${p.specialty}</td>
                    <td>${p.location}</td>
                    <td>
                      <span style="color:var(--accent);font-weight:700">★ ${p.rating}</span>
                      <span style="color:var(--text-muted);font-size:12px">(${p.reviewCount})</span>
                    </td>
                    <td>
                      <span class="badge ${p.available ? 'badge-success' : 'badge-warning'}">
                        ${p.available ? 'متاح' : 'غير متاح'}
                      </span>
                    </td>
                    <td>
                      <div style="display:flex;gap:6px">
                        <button class="btn btn-outline btn-sm" onclick="navigateToProvider('${p.id}')">
                          <i data-lucide="eye"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="adminDeleteProvider('${p.id}')">
                          <i data-lucide="trash-2"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      // Search in table
      document.getElementById('admin-search-providers')?.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('[data-provider-row]').forEach(row => {
          const text = row.textContent.toLowerCase();
          row.style.display = text.includes(q) ? '' : 'none';
        });
      });
    }

    else if (activeSection === 'users') {
      const users = Auth.getUsers();
      content.innerHTML = `
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="user-cog"></i> إدارة المستخدمين</div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>الهاتف</th>
                  <th>البريد الإلكتروني</th>
                  <th>النوع</th>
                  <th>تاريخ التسجيل</th>
                </tr>
              </thead>
              <tbody>
                ${users.map(u => {
                  const types = { admin: '🛡 مشرف', provider: '🔧 مقدم خدمة', client: '👤 عميل' };
                  const badgeClass = { admin: 'badge-danger', provider: 'badge-primary', client: 'badge-success' };
                  const date = new Date(u.createdAt).toLocaleDateString('ar-EG');
                  return `
                    <tr>
                      <td><strong>${u.name}</strong></td>
                      <td dir="ltr" style="text-align:right">${u.phone}</td>
                      <td dir="ltr" style="text-align:right">${u.email || '—'}</td>
                      <td><span class="badge ${badgeClass[u.type] || 'badge-success'}">${types[u.type] || 'عميل'}</span></td>
                      <td style="color:var(--text-muted)">${date}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    else if (activeSection === 'categories') {
      content.innerHTML = `
        <div class="dashboard-section-card">
          <div class="dashboard-section-header">
            <div class="dashboard-section-title"><i data-lucide="grid-3x3"></i> إدارة التصنيفات</div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>التصنيف</th>
                  <th>الوصف</th>
                  <th>عدد المقدمين</th>
                  <th>اللون</th>
                </tr>
              </thead>
              <tbody>
                ${DALNI_DATA.categories.map(cat => `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px">
                        <div style="width:36px;height:36px;border-radius:8px;background:${cat.bg};display:flex;align-items:center;justify-content:center;font-size:18px">${cat.emoji}</div>
                        <strong>${cat.name}</strong>
                      </div>
                    </td>
                    <td style="color:var(--text-secondary)">${cat.description}</td>
                    <td>
                      <span style="font-weight:700;color:var(--primary)">${DALNI_DATA.providers.filter(p => p.category === cat.id).length}</span>
                    </td>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px">
                        <div style="width:20px;height:20px;border-radius:4px;background:${cat.color}"></div>
                        <code style="font-size:11px;color:var(--text-muted)">${cat.color}</code>
                      </div>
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

  // Global admin delete function
  window.adminDeleteProvider = function(id) {
    if (confirm('هل أنت متأكد من حذف هذا المقدم؟')) {
      const idx = DALNI_DATA.providers.findIndex(p => p.id === id);
      if (idx !== -1) {
        DALNI_DATA.providers.splice(idx, 1);
        showToast('تم حذف المقدم بنجاح', 'success');
        renderSection();
      }
    }
  };

  container.innerHTML = `
    <div class="admin-page">
      <div class="container">
        <!-- Admin Header -->
        <div class="admin-header">
          <div>
            <h1><i data-lucide="shield" style="width:28px;height:28px;vertical-align:middle;margin-left:10px"></i> لوحة الإدارة</h1>
            <p>مرحباً ${user.name} – إدارة منصة دلّني</p>
          </div>
          <div style="display:flex;gap:10px">
            <span style="font-size:13px;opacity:0.8">${new Date().toLocaleDateString('ar-SA', {weekday:'long', year:'numeric', month:'long', day:'numeric'})}</span>
          </div>
        </div>

        <!-- Layout -->
        <div class="admin-layout">
          <!-- Sidebar -->
          <aside class="admin-sidebar">
            <div class="admin-nav-item active" data-section="overview">
              <i data-lucide="layout-dashboard"></i> الرئيسية
            </div>
            <div class="admin-nav-item" data-section="providers">
              <i data-lucide="users"></i> مقدمو الخدمات
              <span style="margin-right:auto;font-size:11px;background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:var(--radius-full);font-weight:700">${DALNI_DATA.providers.length}</span>
            </div>
            <div class="admin-nav-item" data-section="users">
              <i data-lucide="user-cog"></i> المستخدمون
              <span style="margin-right:auto;font-size:11px;background:var(--primary-light);color:var(--primary);padding:2px 8px;border-radius:var(--radius-full);font-weight:700">${Auth.getUsers().length}</span>
            </div>
            <div class="admin-nav-item" data-section="categories">
              <i data-lucide="grid-3x3"></i> التصنيفات
            </div>
            <div style="border-top:1px solid var(--border-light);margin-top:12px;padding-top:12px">
              <div class="admin-nav-item" id="admin-logout" style="color:var(--danger)">
                <i data-lucide="log-out"></i> تسجيل الخروج
              </div>
            </div>
          </aside>

          <!-- Content -->
          <div id="admin-content"></div>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => {
    renderSection();

    document.querySelectorAll('[data-section]').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('[data-section]').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        activeSection = el.dataset.section;
        renderSection();
      });
    });

    document.getElementById('admin-logout')?.addEventListener('click', () => {
      Auth.logout();
      Router._updateNavUI();
      showToast('تم تسجيل الخروج', 'success');
      Router.navigate('home');
    });

    if (window.lucide) lucide.createIcons();
  }, 50);
});
