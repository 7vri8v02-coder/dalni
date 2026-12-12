/**
 * DALNI – Search Page
 */

Router.register('search', function(container, params) {
  const initialQuery = (window._searchParams && window._searchParams.query) || params.query || '';
  const initialCategory = (window._searchParams && window._searchParams.category) || params.category || 'all';
  const initialLocation = (window._searchParams && window._searchParams.location) || params.location || 'all';

  // Clear search params after using
  if (window._searchParams) delete window._searchParams;

  container.innerHTML = `
    <!-- Page Hero -->
    <div class="page-hero">
      <div class="container">
        <div class="page-hero-content">
          <div class="page-hero-label"><i data-lucide="search"></i> البحث</div>
          <h1>البحث عن خدمة</h1>
          <p>ابحث بالاسم أو التخصص أو المنطقة للعثور على ما تحتاجه</p>
        </div>
      </div>
    </div>

    <section class="search-page">
      <div class="container">
        <!-- Search Bar -->
        <div class="search-page-top">
          <div class="search-bar-wrapper">
            <div class="search-bar-input-wrap">
              <i data-lucide="search"></i>
              <input
                type="text"
                class="search-bar-input"
                id="search-input"
                placeholder="ابحث عن خدمة أو مقدم خدمة..."
                value="${initialQuery}"
              />
            </div>
            <div class="search-bar-divider"></div>
            <select class="search-bar-select" id="search-category">
              <option value="all">كل التصنيفات</option>
              ${DALNI_DATA.categories.map(c =>
                `<option value="${c.id}" ${initialCategory === c.id ? 'selected' : ''}>${c.name}</option>`
              ).join('')}
            </select>
            <div class="search-bar-divider"></div>
            <select class="search-bar-select" id="search-location">
              <option value="all">كل المناطق</option>
              ${DALNI_DATA.locations.map(l =>
                `<option value="${l}" ${initialLocation === l ? 'selected' : ''}>${l}</option>`
              ).join('')}
            </select>
            <button class="search-bar-btn" id="do-search-btn">
              <i data-lucide="search"></i> بحث
            </button>
          </div>
        </div>

        <!-- Filter Chips -->
        <div class="filter-bar" id="category-chips">
          <div class="filter-label"><i data-lucide="filter"></i> تصفية:</div>
          <div class="filter-chip ${initialCategory === 'all' ? 'active' : ''}" data-cat="all">الكل</div>
          ${DALNI_DATA.categories.map(c =>
            `<div class="filter-chip ${initialCategory === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</div>`
          ).join('')}
        </div>

        <!-- Results -->
        <div id="search-results-area"></div>
      </div>
    </section>
  `;

  function doSearch() {
    const query = document.getElementById('search-input')?.value || '';
    const category = document.getElementById('search-category')?.value || 'all';
    const location = document.getElementById('search-location')?.value || 'all';

    const results = searchProviders(query, category, location);
    renderResults(results, query, category, location);
  }

  function renderResults(results, query, category, location) {
    const area = document.getElementById('search-results-area');
    if (!area) return;

    let filterDesc = [];
    if (query) filterDesc.push(`"${query}"`);
    if (category !== 'all') {
      const cat = getCategoryById(category);
      if (cat) filterDesc.push(cat.name);
    }
    if (location !== 'all') filterDesc.push(location);

    if (results.length === 0) {
      area.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon"><i data-lucide="search-x"></i></div>
          <h3>لا توجد نتائج</h3>
          <p>لم نجد مقدمي خدمات مطابقين لبحثك. جرّب كلمات مختلفة أو قلّل الفلاتر.</p>
          <button class="btn btn-primary" id="clear-search">إزالة الفلاتر</button>
        </div>
      `;
      document.getElementById('clear-search')?.addEventListener('click', () => {
        document.getElementById('search-input').value = '';
        document.getElementById('search-category').value = 'all';
        document.getElementById('search-location').value = 'all';
        doSearch();
      });
    } else {
      area.innerHTML = `
        <div class="search-results-header">
          <div class="search-results-count">
            تم العثور على <strong>${results.length}</strong> نتيجة
            ${filterDesc.length ? 'لـ ' + filterDesc.join(' · ') : ''}
          </div>
          <div class="search-sort">
            <span style="font-size:13px;color:var(--text-secondary)">ترتيب حسب:</span>
            <select id="sort-select" style="padding:8px 12px;border:2px solid var(--border);border-radius:8px;font-size:13px;font-family:var(--font-ar);background:white;cursor:pointer">
              <option value="rating">الأعلى تقييماً</option>
              <option value="reviews">الأكثر تقييماً</option>
              <option value="experience">الأكثر خبرة</option>
            </select>
          </div>
        </div>
        <div class="providers-grid" id="results-grid">
          ${results.map(p => createProviderCard(p)).join('')}
        </div>
      `;

      document.getElementById('sort-select')?.addEventListener('change', (e) => {
        const val = e.target.value;
        let sorted = [...results];
        if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);
        else if (val === 'reviews') sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        else if (val === 'experience') sorted.sort((a, b) => b.experience - a.experience);

        document.getElementById('results-grid').innerHTML = sorted.map(p => createProviderCard(p)).join('');
        if (window.lucide) lucide.createIcons();
      });
    }

    if (window.lucide) lucide.createIcons();
  }

  // Event listeners
  setTimeout(() => {
    document.getElementById('do-search-btn')?.addEventListener('click', doSearch);
    document.getElementById('search-input')?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') doSearch();
    });

    // Category chips
    document.querySelectorAll('.filter-chip[data-cat]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip[data-cat]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.cat;
        document.getElementById('search-category').value = cat;
        doSearch();
      });
    });

    // Initial search
    doSearch();
    if (window.lucide) lucide.createIcons();
  }, 50);
});
