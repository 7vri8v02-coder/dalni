/**
 * DALNI – Providers List Page
 */

Router.register('providers', function(container, params) {
  const activeCategory = params.category || 'all';

  container.innerHTML = `
    <!-- Page Hero -->
    <div class="page-hero">
      <div class="container">
        <div class="page-hero-content">
          <div class="page-hero-label"><i data-lucide="users"></i> مقدمو الخدمات</div>
          <h1>مقدمو الخدمات</h1>
          <p>تصفح قائمة مقدمي الخدمات المتاحين في منطقتك</p>
        </div>
      </div>
    </div>

    <section class="providers-page">
      <div class="container">
        <div class="providers-page-layout">

          <!-- Sidebar Filters -->
          <aside class="providers-sidebar">
            <div class="sidebar-section">
              <div class="sidebar-section-title">التصنيف</div>
              <div class="sidebar-option ${activeCategory === 'all' ? 'active' : ''}" data-filter-cat="all">
                الكل
                <span class="sidebar-option-count">${DALNI_DATA.providers.length}</span>
              </div>
              ${DALNI_DATA.categories.map(cat => {
                const count = DALNI_DATA.providers.filter(p => p.category === cat.id).length;
                return count > 0 ? `
                  <div class="sidebar-option ${activeCategory === cat.id ? 'active' : ''}" data-filter-cat="${cat.id}">
                    ${cat.name}
                    <span class="sidebar-option-count">${count}</span>
                  </div>
                ` : '';
              }).join('')}
            </div>

            <div class="sidebar-section">
              <div class="sidebar-section-title">المنطقة</div>
              <div class="sidebar-option active" data-filter-loc="all">
                كل المناطق
                <span class="sidebar-option-count">${DALNI_DATA.providers.length}</span>
              </div>
              ${DALNI_DATA.locations.map(loc => {
                const count = DALNI_DATA.providers.filter(p => p.location === loc).length;
                return count > 0 ? `
                  <div class="sidebar-option" data-filter-loc="${loc}">
                    ${loc}
                    <span class="sidebar-option-count">${count}</span>
                  </div>
                ` : '';
              }).join('')}
            </div>

            <div class="sidebar-section">
              <div class="sidebar-section-title">الحالة</div>
              <div class="sidebar-option active" data-filter-avail="all">الكل</div>
              <div class="sidebar-option" data-filter-avail="available">متاح الآن فقط</div>
            </div>
          </aside>

          <!-- Main Content -->
          <div>
            <div class="search-results-header">
              <div class="search-results-count" id="providers-count">
                عرض <strong>${DALNI_DATA.providers.length}</strong> مقدم خدمة
              </div>
              <div class="search-sort">
                <span style="font-size:13px;color:var(--text-secondary)">ترتيب:</span>
                <select id="providers-sort" style="padding:8px 12px;border:2px solid var(--border);border-radius:8px;font-size:13px;font-family:var(--font-ar);background:white;cursor:pointer">
                  <option value="rating">الأعلى تقييماً</option>
                  <option value="reviews">الأكثر تقييماً</option>
                  <option value="experience">الأكثر خبرة</option>
                </select>
              </div>
            </div>
            <div class="providers-grid" id="providers-grid">
              ${DALNI_DATA.providers.map(p => createProviderCard(p)).join('')}
            </div>
            <div id="providers-empty" class="empty-state" style="display:none">
              <div class="empty-state-icon"><i data-lucide="users-x"></i></div>
              <h3>لا يوجد مقدمو خدمات</h3>
              <p>لا توجد نتائج لهذا الفلتر. جرب فلتراً آخر.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  let currentFilters = {
    category: activeCategory,
    location: 'all',
    availability: 'all'
  };

  function applyFilters() {
    let results = [...DALNI_DATA.providers];

    if (currentFilters.category !== 'all') {
      results = results.filter(p => p.category === currentFilters.category);
    }
    if (currentFilters.location !== 'all') {
      results = results.filter(p => p.location === currentFilters.location);
    }
    if (currentFilters.availability === 'available') {
      results = results.filter(p => p.available);
    }

    // Sort
    const sortVal = document.getElementById('providers-sort')?.value || 'rating';
    if (sortVal === 'rating') results.sort((a, b) => b.rating - a.rating);
    else if (sortVal === 'reviews') results.sort((a, b) => b.reviewCount - a.reviewCount);
    else if (sortVal === 'experience') results.sort((a, b) => b.experience - a.experience);

    const grid = document.getElementById('providers-grid');
    const empty = document.getElementById('providers-empty');
    const count = document.getElementById('providers-count');

    if (count) count.innerHTML = `عرض <strong>${results.length}</strong> مقدم خدمة`;

    if (results.length === 0) {
      grid.style.display = 'none';
      empty.style.display = 'flex';
    } else {
      grid.style.display = 'grid';
      empty.style.display = 'none';
      grid.innerHTML = results.map(p => createProviderCard(p)).join('');
    }

    if (window.lucide) lucide.createIcons();
  }

  setTimeout(() => {
    // Category sidebar
    document.querySelectorAll('[data-filter-cat]').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('[data-filter-cat]').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        currentFilters.category = el.dataset.filterCat;
        applyFilters();
      });
    });

    // Location sidebar
    document.querySelectorAll('[data-filter-loc]').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('[data-filter-loc]').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        currentFilters.location = el.dataset.filterLoc;
        applyFilters();
      });
    });

    // Availability
    document.querySelectorAll('[data-filter-avail]').forEach(el => {
      el.addEventListener('click', () => {
        document.querySelectorAll('[data-filter-avail]').forEach(e => e.classList.remove('active'));
        el.classList.add('active');
        currentFilters.availability = el.dataset.filterAvail;
        applyFilters();
      });
    });

    // Sort
    document.getElementById('providers-sort')?.addEventListener('change', applyFilters);

    // Apply initial category filter
    if (activeCategory !== 'all') applyFilters();

    if (window.lucide) lucide.createIcons();
  }, 50);
});
