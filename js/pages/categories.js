/**
 * DALNI – Categories Page
 */

Router.register('categories', function(container) {
  container.innerHTML = `
    <!-- Page Hero -->
    <div class="page-hero">
      <div class="container">
        <div class="page-hero-content">
          <div class="page-hero-label">
            <i data-lucide="grid-3x3"></i> دلّني
          </div>
          <h1>تصنيفات الخدمات</h1>
          <p>اختر التصنيف المناسب لعرض مقدمي الخدمات في منطقتك</p>
        </div>
      </div>
    </div>

    <!-- Categories Content -->
    <section class="categories-page">
      <div class="container">
        <div class="categories-page-grid" id="categories-grid">
          ${DALNI_DATA.categories.map(cat => `
            <div class="category-card" style="--cat-color: ${cat.color}; --cat-bg: ${cat.bg}"
                 onclick="navigateToCategory('${cat.id}')">
              <div class="category-icon-wrap">
                <i data-lucide="${cat.icon}"></i>
              </div>
              <div class="category-name">${cat.name}</div>
              <div class="category-count">${cat.count} مقدم خدمة</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:4px;line-height:1.5">${cat.description}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  setTimeout(() => {
    if (window.lucide) lucide.createIcons();
  }, 50);
});
