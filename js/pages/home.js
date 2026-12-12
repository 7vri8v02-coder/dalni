/**
 * DALNI – Home Page
 */

Router.register('home', function(container) {
  const featured = DALNI_DATA.providers.filter(p => p.rating >= 4.7).slice(0, 6);
  const topCategories = DALNI_DATA.categories.slice(0, 8);

  container.innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-dots">
        <div class="hero-dot" style="width:300px;height:300px;top:-100px;right:-80px;animation-delay:0s;animation-duration:10s"></div>
        <div class="hero-dot" style="width:200px;height:200px;bottom:-60px;left:-60px;animation-delay:3s;animation-duration:12s"></div>
        <div class="hero-dot" style="width:120px;height:120px;top:30%;left:10%;animation-delay:6s;animation-duration:8s"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-eyebrow">
            <i data-lucide="map-pin"></i>
            شندي وولاية نهر النيل · السودان
          </div>
          <h1 class="hero-title">
            خدماتك <span class="highlight">أقرب</span> إليك
          </h1>
          <p class="hero-subtitle">
            ابحث عن أفضل مقدمي الخدمات في منطقتك بكل سهولة.<br>
            كهرباء، سباكة، تعليم، تقنية، ونجارة – كل ما تحتاجه في مكان واحد.
          </p>

          <!-- Search Bar -->
          <div class="hero-search">
            <div class="search-bar-wrapper">
              <div class="search-bar-input-wrap">
                <i data-lucide="search"></i>
                <input
                  type="text"
                  class="search-bar-input"
                  id="hero-search-input"
                  placeholder="ابحث عن خدمة أو مقدم خدمة..."
                />
              </div>
              <div class="search-bar-divider"></div>
              <select class="search-bar-select" id="hero-search-category">
                <option value="all">كل التصنيفات</option>
                ${DALNI_DATA.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
              </select>
              <div class="search-bar-divider"></div>
              <select class="search-bar-select" id="hero-search-location">
                <option value="all">كل المناطق</option>
                ${DALNI_DATA.locations.map(l => `<option value="${l}">${l}</option>`).join('')}
              </select>
              <button class="search-bar-btn" id="hero-search-btn">
                <i data-lucide="search"></i>
                بحث
              </button>
            </div>
          </div>

          <div class="hero-cta-group">
            <a href="#" class="btn btn-white btn-lg" data-route="categories">
              <i data-lucide="grid-3x3"></i>
              استعراض الخدمات
            </a>
            <a href="#" class="btn btn-lg" style="border:2px solid rgba(255,255,255,0.4);color:white;background:rgba(255,255,255,0.12);backdrop-filter:blur(8px)" data-route="register">
              <i data-lucide="user-plus"></i>
              سجّل كمقدم خدمة
            </a>
          </div>

          <div class="hero-stats">
            <div class="hero-stat-item">
              <div class="hero-stat-number">+${DALNI_DATA.providers.length}</div>
              <div class="hero-stat-label">مقدم خدمة</div>
            </div>
            <div class="hero-stat-item">
              <div class="hero-stat-number">${DALNI_DATA.categories.length}</div>
              <div class="hero-stat-label">تصنيف خدمة</div>
            </div>
            <div class="hero-stat-item">
              <div class="hero-stat-number">+500</div>
              <div class="hero-stat-label">عميل راضٍ</div>
            </div>
            <div class="hero-stat-item">
              <div class="hero-stat-number">4.8★</div>
              <div class="hero-stat-label">متوسط التقييم</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES -->
    <section class="home-categories-section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-label"><i data-lucide="grid-3x3"></i> التصنيفات</div>
          <h2 class="section-title">تصنيفات الخدمات</h2>
          <p class="section-desc">اختر التصنيف المناسب وتصفح مقدمي الخدمات في منطقتك</p>
        </div>
        <div class="categories-grid" id="home-categories">
          ${topCategories.map(c => createCategoryCard(c)).join('')}
        </div>
        <div style="text-align:center;margin-top:36px">
          <a href="#" class="btn btn-outline btn-lg" data-route="categories">
            عرض كل التصنيفات
            <i data-lucide="arrow-left"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="how-it-works-section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-label"><i data-lucide="help-circle"></i> كيف يعمل؟</div>
          <h2 class="section-title">ثلاث خطوات بسيطة</h2>
          <p class="section-desc">الوصول إلى مقدم الخدمة المناسب أصبح سهلاً وسريعاً</p>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">١</div>
            <h3 class="step-title">ابحث عن الخدمة</h3>
            <p class="step-desc">استخدم شريط البحث أو تصفح التصنيفات للعثور على الخدمة التي تحتاجها</p>
          </div>
          <div class="step-card">
            <div class="step-number">٢</div>
            <h3 class="step-title">اختر مقدم الخدمة</h3>
            <p class="step-desc">اطلع على ملفات مقدمي الخدمات، تقييماتهم، وخبراتهم لاتخاذ القرار الأنسب</p>
          </div>
          <div class="step-card">
            <div class="step-number">٣</div>
            <h3 class="step-title">تواصل مباشرةً</h3>
            <p class="step-desc">تواصل مع مقدم الخدمة عبر الاتصال المباشر أو الواتساب واحجز موعدك</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURED PROVIDERS -->
    <section class="home-providers-section">
      <div class="container">
        <div class="section-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px">
          <div>
            <div class="section-label"><i data-lucide="star"></i> مميزون</div>
            <h2 class="section-title" style="margin-bottom:0">مقدمو الخدمات المقترحون</h2>
          </div>
          <a href="#" class="btn btn-outline" data-route="providers">
            عرض الكل <i data-lucide="arrow-left"></i>
          </a>
        </div>
        <div class="providers-grid" id="home-providers">
          ${featured.map(p => createProviderCard(p)).join('')}
        </div>
      </div>
    </section>

    <!-- CTA BANNER -->
    <div class="container">
      <div class="cta-banner">
        <div class="cta-banner-content">
          <h2>هل أنت مقدم خدمة؟ سجّل الآن مجاناً!</h2>
          <p>انضم إلى مئات من أصحاب المهن والحرف وعرّف بخدماتك لآلاف العملاء في منطقتك</p>
          <div class="cta-banner-actions">
            <a href="#" class="btn btn-white btn-lg" data-route="register">
              <i data-lucide="user-plus"></i>
              إنشاء حساب مجاني
            </a>
            <a href="#" class="btn btn-lg" style="border:2px solid rgba(255,255,255,0.4);color:white;background:rgba(255,255,255,0.1)" data-route="providers">
              استعراض المنصة
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  // Setup search button
  setTimeout(() => {
    const btn = document.getElementById('hero-search-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const query = document.getElementById('hero-search-input')?.value || '';
        const category = document.getElementById('hero-search-category')?.value || 'all';
        const location = document.getElementById('hero-search-location')?.value || 'all';
        window._searchParams = { query, category, location };
        Router.navigate('search', { query, category, location });
      });
    }

    const searchInput = document.getElementById('hero-search-input');
    if (searchInput) {
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          document.getElementById('hero-search-btn')?.click();
        }
      });
    }

    if (window.lucide) lucide.createIcons();
  }, 50);
});
