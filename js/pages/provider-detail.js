/**
 * DALNI – Provider Detail Page
 */

Router.register('provider-detail', function(container, params) {
  const provider = getProviderById(params.id);

  if (!provider) {
    container.innerHTML = `
      <div class="empty-state" style="min-height:60vh">
        <div class="empty-state-icon"><i data-lucide="user-x"></i></div>
        <h3>مقدم الخدمة غير موجود</h3>
        <p>لم يتم العثور على هذا الملف. ربما تم حذفه أو تغيير رابطه.</p>
        <a href="#" class="btn btn-primary" data-route="providers">العودة للقائمة</a>
      </div>
    `;
    setTimeout(() => { if (window.lucide) lucide.createIcons(); }, 50);
    return;
  }

  const category = getCategoryById(provider.category);
  const reviews = getProviderReviews(provider.id);
  const availableText = provider.available ? 'متاح الآن' : 'غير متاح حالياً';
  const availableClass = provider.available ? 'badge-success' : 'badge-warning';

  container.innerHTML = `
    <!-- Back Navigation -->
    <div style="background:var(--bg-primary);border-bottom:1px solid var(--border-light);padding:12px 0">
      <div class="container">
        <div style="display:flex;align-items:center;gap:8px;font-size:14px;color:var(--text-secondary)">
          <a href="#" data-route="home" style="color:var(--text-secondary)">الرئيسية</a>
          <span>/</span>
          <a href="#" data-route="providers" style="color:var(--text-secondary)">مقدمو الخدمات</a>
          <span>/</span>
          <span style="color:var(--text-primary);font-weight:600">${provider.name}</span>
        </div>
      </div>
    </div>

    <section class="provider-detail-page">
      <div class="container">
        <div class="provider-detail-layout">

          <!-- Main Content -->
          <div class="provider-detail-main">

            <!-- Profile Card -->
            <div class="provider-profile-card">
              <div class="provider-profile-cover"></div>
              <div class="provider-profile-body">
                <div style="display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap">
                  <div class="provider-profile-avatar" style="background:linear-gradient(135deg,${provider.avatarColor},${provider.avatarColor}cc)">
                    ${provider.initials}
                  </div>
                  <div class="provider-profile-info">
                    <h1 class="provider-profile-name">${provider.name}</h1>
                    <div class="provider-profile-specialty">
                      <i data-lucide="${category?.icon || 'briefcase'}"></i>
                      ${provider.specialty}
                    </div>
                    <div class="provider-profile-meta">
                      <div class="provider-meta-item">
                        <i data-lucide="map-pin"></i>
                        ${provider.location} – ${provider.area}
                      </div>
                      <div class="provider-meta-item">
                        <i data-lucide="briefcase"></i>
                        خبرة ${provider.experience} سنوات
                      </div>
                      <div class="provider-meta-item">
                        ${generateStars(provider.rating)}
                        <strong>${provider.rating}</strong>
                        <span style="color:var(--text-muted)">(${provider.reviewCount} تقييم)</span>
                      </div>
                      <span class="badge ${availableClass}">
                        <i data-lucide="${provider.available ? 'check-circle' : 'clock'}"></i>
                        ${availableText}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bio -->
            <div class="provider-bio-card">
              <h3><i data-lucide="user"></i> نبذة عن مقدم الخدمة</h3>
              <p class="provider-bio-text">${provider.bio}</p>
            </div>

            <!-- Services -->
            <div class="provider-bio-card">
              <h3><i data-lucide="list-checks"></i> الخدمات التي أقدمها</h3>
              <div class="services-list">
                ${provider.services.map(s => `
                  <div class="service-item">
                    <div class="service-item-name">
                      <i data-lucide="check" style="width:16px;height:16px;color:var(--success);display:inline;vertical-align:middle;margin-left:6px"></i>
                      ${s.name}
                    </div>
                    <div class="service-item-price">${s.price}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Reviews -->
            <div class="provider-bio-card">
              <h3><i data-lucide="star"></i> التقييمات والمراجعات</h3>

              <!-- Rating Summary -->
              <div style="display:flex;align-items:center;gap:24px;padding:20px;background:var(--bg-primary);border-radius:var(--radius-md);margin-bottom:20px;flex-wrap:wrap">
                <div style="text-align:center">
                  <div style="font-size:48px;font-weight:900;color:var(--text-primary);line-height:1">${provider.rating}</div>
                  <div>${generateStars(provider.rating)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:4px">${provider.reviewCount} تقييم</div>
                </div>
                <div style="flex:1">
                  ${[5,4,3,2,1].map(star => {
                    const count = reviews.filter(r => r.rating === star).length;
                    const percent = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0;
                    return `
                      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                        <span style="font-size:12px;color:var(--text-secondary);min-width:40px">${star} ★</span>
                        <div style="flex:1;height:6px;background:var(--border);border-radius:3px;overflow:hidden">
                          <div style="height:100%;width:${percent}%;background:var(--accent);border-radius:3px;transition:width 0.5s ease"></div>
                        </div>
                        <span style="font-size:12px;color:var(--text-muted);min-width:30px">${count}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Review Cards -->
              ${reviews.length > 0 ? reviews.map(r => `
                <div class="review-card">
                  <div class="review-header">
                    <div class="review-avatar">${r.initials}</div>
                    <div>
                      <div class="review-name">${r.name}</div>
                      <div style="display:flex;align-items:center;gap:8px">
                        ${generateStars(r.rating)}
                        <span class="review-date" style="font-size:12px;color:var(--text-muted)">${r.date}</span>
                      </div>
                    </div>
                  </div>
                  <p class="review-text">${r.comment}</p>
                </div>
              `).join('') : `
                <div class="empty-state" style="padding:40px 0">
                  <div class="empty-state-icon"><i data-lucide="message-square"></i></div>
                  <p>لا توجد تقييمات حتى الآن. كن أول من يقيّم هذا المقدم!</p>
                </div>
              `}
            </div>
          </div>

          <!-- Contact Sidebar -->
          <aside>
            <div class="provider-contact-card">
              <div class="contact-card-title">
                <i data-lucide="phone-call"></i>
                تواصل مع المقدم
              </div>

              <div class="contact-card-actions">
                <button class="btn btn-phone btn-block" onclick="callProvider('${provider.phone}')">
                  <i data-lucide="phone"></i>
                  اتصال: ${provider.phone}
                </button>
                <button class="btn btn-whatsapp btn-block" onclick="whatsappProvider('${provider.whatsapp}', '${provider.name}')">
                  <i data-lucide="message-circle"></i>
                  تواصل عبر واتساب
                </button>
              </div>

              <div class="contact-info-row">
                <i data-lucide="map-pin"></i>
                <span>${provider.location}، ${provider.area}</span>
              </div>
              <div class="contact-info-row">
                <i data-lucide="briefcase"></i>
                <span>خبرة ${provider.experience} سنوات في المجال</span>
              </div>
              <div class="contact-info-row">
                <i data-lucide="clock"></i>
                <span>${provider.available ? 'متاح للعمل الآن' : 'غير متاح حالياً'}</span>
              </div>

              <div style="border-top:1px solid var(--border-light);padding-top:16px;margin-top:8px">
                <div style="font-size:12px;color:var(--text-muted);text-align:center;line-height:1.6">
                  يتم التواصل مباشرةً مع مقدم الخدمة.<br>
                  دلّني لا تتوسط في المعاملات المالية.
                </div>
              </div>
            </div>

            <!-- Similar Providers -->
            <div style="background:white;border-radius:var(--radius-lg);border:1px solid var(--border-light);padding:24px;margin-top:20px;box-shadow:var(--shadow-sm)">
              <h4 style="font-size:15px;font-weight:700;margin-bottom:16px;display:flex;align-items:center;gap:8px">
                <i data-lucide="users" style="width:18px;height:18px;color:var(--primary)"></i>
                مقدمون مشابهون
              </h4>
              ${DALNI_DATA.providers
                .filter(p => p.category === provider.category && p.id !== provider.id)
                .slice(0, 3)
                .map(p => `
                  <div onclick="navigateToProvider('${p.id}')" style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--radius-md);cursor:pointer;transition:background 0.2s;margin-bottom:8px"
                       onmouseover="this.style.background='var(--bg-primary)'"
                       onmouseout="this.style.background='transparent'">
                    <div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,${p.avatarColor},${p.avatarColor}cc);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:15px;flex-shrink:0">${p.initials}</div>
                    <div style="flex:1;min-width:0">
                      <div style="font-size:14px;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
                      <div style="font-size:12px;color:var(--text-secondary)">${p.specialty}</div>
                      <div style="font-size:11px;color:var(--text-muted)">${generateStars(p.rating)} ${p.rating}</div>
                    </div>
                  </div>
                `).join('') || '<p style="font-size:14px;color:var(--text-muted)">لا يوجد مقدمون مشابهون حالياً.</p>'}
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;

  setTimeout(() => {
    if (window.lucide) lucide.createIcons();
  }, 50);
});
