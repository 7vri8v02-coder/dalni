/**
 * DALNI – Data Module
 * Mock data for Shendi / Nile River State, Sudan
 */

const DALNI_DATA = {

  // ========== CATEGORIES ==========
  categories: [
    {
      id: 'electricity',
      name: 'خدمات الكهرباء',
      icon: 'zap',
      emoji: '⚡',
      color: '#F59E0B',
      bg: '#FEF3C7',
      description: 'تمديدات كهربائية، صيانة، تركيب',
      count: 8
    },
    {
      id: 'plumbing',
      name: 'السباكة',
      icon: 'droplets',
      emoji: '🔧',
      color: '#3B82F6',
      bg: '#EFF6FF',
      description: 'تمديدات مياه، صرف صحي، صيانة',
      count: 6
    },
    {
      id: 'carpentry',
      name: 'النجارة والأثاث',
      icon: 'hammer',
      emoji: '🪵',
      color: '#92400E',
      bg: '#FEF3C7',
      description: 'تصنيع وتركيب وإصلاح الأثاث',
      count: 5
    },
    {
      id: 'appliances',
      name: 'صيانة الأجهزة',
      icon: 'tv',
      emoji: '📺',
      color: '#6366F1',
      bg: '#EDE9FE',
      description: 'تلفاز، غسالة، ثلاجة، مكيف',
      count: 7
    },
    {
      id: 'ac',
      name: 'تكييف وتبريد',
      icon: 'wind',
      emoji: '❄️',
      color: '#06B6D4',
      bg: '#ECFEFF',
      description: 'تركيب وصيانة أجهزة التكييف',
      count: 4
    },
    {
      id: 'cleaning',
      name: 'خدمات النظافة',
      icon: 'sparkles',
      emoji: '🧹',
      color: '#10B981',
      bg: '#D1FAE5',
      description: 'تنظيف منازل ومكاتب ومحلات',
      count: 6
    },
    {
      id: 'design',
      name: 'التصميم والجرافيك',
      icon: 'palette',
      emoji: '🎨',
      color: '#EC4899',
      bg: '#FCE7F3',
      description: 'تصميم شعارات، مطبوعات، واجهات',
      count: 4
    },
    {
      id: 'it',
      name: 'تقنية المعلومات',
      icon: 'laptop',
      emoji: '💻',
      color: '#1D6FE8',
      bg: '#EBF3FF',
      description: 'صيانة كمبيوتر، شبكات، برمجة',
      count: 5
    },
    {
      id: 'education',
      name: 'التعليم والدروس',
      icon: 'graduation-cap',
      emoji: '📚',
      color: '#7C3AED',
      bg: '#EDE9FE',
      description: 'مدرسون خصوصيون لجميع المراحل',
      count: 9
    },
    {
      id: 'construction',
      name: 'البناء والتشطيبات',
      icon: 'building',
      emoji: '🏗️',
      color: '#EF4444',
      bg: '#FEE2E2',
      description: 'بناء، دهان، سيراميك، تشطيبات',
      count: 7
    }
  ],

  // ========== LOCATIONS ==========
  locations: [
    'شندي',
    'المتمة',
    'النيل الأبيض',
    'بربر',
    'عطبرة',
    'أم دبيكرات',
    'الدامر',
    'الحلفاية'
  ],

  // ========== PROVIDERS ==========
  providers: [
    {
      id: 'p001',
      name: 'أحمد محمد عبدالله',
      specialty: 'فني كهرباء معتمد',
      category: 'electricity',
      bio: 'فني كهرباء معتمد بخبرة أكثر من 10 سنوات في مجال التمديدات الكهربائية والصيانة. متخصص في التمديدات المنزلية والتجارية، وتركيب لوحات التحكم الكهربائية، وحل أعطال الكهرباء.',
      location: 'شندي',
      area: 'حي المحافظة',
      phone: '0912345678',
      whatsapp: '0912345678',
      rating: 4.9,
      reviewCount: 87,
      experience: 10,
      available: true,
      services: [
        { name: 'تمديد كهربائي منزلي', price: 'من 500 جنيه' },
        { name: 'صيانة وأعطال كهربائية', price: 'من 150 جنيه' },
        { name: 'تركيب لوحات التحكم', price: 'من 800 جنيه' },
        { name: 'تركيب إنارة وأباجورات', price: 'من 100 جنيه' }
      ],
      initials: 'أم',
      avatarColor: '#1D6FE8'
    },
    {
      id: 'p002',
      name: 'سارة أحمد إبراهيم',
      specialty: 'مدرسة رياضيات وفيزياء',
      category: 'education',
      bio: 'معلمة متخصصة في الرياضيات والفيزياء لمرحلة الثانوي. حاصلة على بكالوريوس في الرياضيات من جامعة النيلين. خبرة 7 سنوات في تدريس طلاب الشهادة السودانية والمرحلة المتوسطة.',
      location: 'شندي',
      area: 'حي السوق',
      phone: '0922456789',
      whatsapp: '0922456789',
      rating: 4.8,
      reviewCount: 63,
      experience: 7,
      available: true,
      services: [
        { name: 'دروس رياضيات (شهادة سودانية)', price: 'من 300 جنيه/جلسة' },
        { name: 'دروس فيزياء', price: 'من 300 جنيه/جلسة' },
        { name: 'تأسيس رياضيات (أساس)', price: 'من 150 جنيه/جلسة' },
        { name: 'مجموعات (3-5 طلاب)', price: 'من 100 جنيه/طالب' }
      ],
      initials: 'سأ',
      avatarColor: '#EC4899'
    },
    {
      id: 'p003',
      name: 'خالد عبدالرحمن محمد',
      specialty: 'فني سباكة وتمديدات مياه',
      category: 'plumbing',
      bio: 'فني سباكة بخبرة 8 سنوات في تمديدات المياه وشبكات الصرف الصحي. أعمل في المنازل والمحلات التجارية. متوفر للطوارئ 24 ساعة.',
      location: 'المتمة',
      area: 'وسط البلد',
      phone: '0933567890',
      whatsapp: '0933567890',
      rating: 4.7,
      reviewCount: 54,
      experience: 8,
      available: true,
      services: [
        { name: 'تمديد مواسير مياه', price: 'من 400 جنيه' },
        { name: 'إصلاح تسربات المياه', price: 'من 200 جنيه' },
        { name: 'تركيب خزانات مياه', price: 'من 300 جنيه' },
        { name: 'صيانة شبكات الصرف', price: 'من 250 جنيه' }
      ],
      initials: 'خع',
      avatarColor: '#3B82F6'
    },
    {
      id: 'p004',
      name: 'محمد الأمين حسن',
      specialty: 'نجار وصانع أثاث',
      category: 'carpentry',
      bio: 'نجار متخصص في تصنيع وتركيب الأثاث المنزلي والمكتبي. ورشة مجهزة بأحدث المعدات. أقدم خدمات التصليح والتجديد والتصنيع حسب الطلب.',
      location: 'شندي',
      area: 'المنطقة الصناعية',
      phone: '0944678901',
      whatsapp: '0944678901',
      rating: 4.6,
      reviewCount: 42,
      experience: 12,
      available: true,
      services: [
        { name: 'تصنيع غرفة نوم كاملة', price: 'حسب الاتفاق' },
        { name: 'تركيب مطابخ خشبية', price: 'من 2000 جنيه' },
        { name: 'إصلاح وترميم الأثاث', price: 'من 150 جنيه' },
        { name: 'أبواب ونوافذ خشبية', price: 'من 500 جنيه' }
      ],
      initials: 'مأ',
      avatarColor: '#92400E'
    },
    {
      id: 'p005',
      name: 'نور الدين عبدالله علي',
      specialty: 'فني تكييف وتبريد',
      category: 'ac',
      bio: 'متخصص في تركيب وصيانة أجهزة التكييف المنزلية والتجارية. معتمد من وكالات كبرى. أوفر ضمان على جميع الأعمال.',
      location: 'عطبرة',
      area: 'حي الموردة',
      phone: '0955789012',
      whatsapp: '0955789012',
      rating: 4.9,
      reviewCount: 71,
      experience: 6,
      available: true,
      services: [
        { name: 'تركيب مكيف سبليت', price: 'من 600 جنيه' },
        { name: 'صيانة دورية للمكيف', price: 'من 250 جنيه' },
        { name: 'ملء فريون', price: 'من 400 جنيه' },
        { name: 'تصليح أعطال التكييف', price: 'من 200 جنيه' }
      ],
      initials: 'نع',
      avatarColor: '#06B6D4'
    },
    {
      id: 'p006',
      name: 'فاطمة الزهراء يوسف',
      specialty: 'خدمات تنظيف منزلي',
      category: 'cleaning',
      bio: 'أقدم خدمات تنظيف احترافية للمنازل والمكاتب باستخدام أحدث المعدات والمواد المعقمة. فريق عمل نسائي متخصص.',
      location: 'شندي',
      area: 'حي السلام',
      phone: '0966890123',
      whatsapp: '0966890123',
      rating: 4.8,
      reviewCount: 48,
      experience: 5,
      available: true,
      services: [
        { name: 'تنظيف منزل كامل', price: 'من 1000 جنيه' },
        { name: 'تنظيف شقة', price: 'من 500 جنيه' },
        { name: 'تنظيف مكاتب وشركات', price: 'من 800 جنيه' },
        { name: 'تنظيف بعد تشييد', price: 'حسب الاتفاق' }
      ],
      initials: 'فز',
      avatarColor: '#10B981'
    },
    {
      id: 'p007',
      name: 'عمر فاروق محمد',
      specialty: 'مصمم جرافيك',
      category: 'design',
      bio: 'مصمم جرافيك بخبرة 5 سنوات. متخصص في تصميم الهوية التجارية والمطبوعات والمحتوى الرقمي للسوشيال ميديا. أعمل بأحدث برامج التصميم.',
      location: 'الدامر',
      area: 'حي الجامعة',
      phone: '0977901234',
      whatsapp: '0977901234',
      rating: 4.7,
      reviewCount: 35,
      experience: 5,
      available: false,
      services: [
        { name: 'تصميم شعار (Logo)', price: 'من 500 جنيه' },
        { name: 'هوية بصرية كاملة', price: 'من 2000 جنيه' },
        { name: 'تصاميم سوشيال ميديا', price: 'من 100 جنيه' },
        { name: 'تصميم مطبوعات', price: 'من 200 جنيه' }
      ],
      initials: 'عف',
      avatarColor: '#EC4899'
    },
    {
      id: 'p008',
      name: 'ياسر التجاني علي',
      specialty: 'فني كمبيوتر وشبكات',
      category: 'it',
      bio: 'متخصص في صيانة الحاسوب وتركيب الشبكات وحل مشاكل البرمجيات. خبرة 6 سنوات في خدمة الأفراد والشركات.',
      location: 'بربر',
      area: 'السوق الرئيسي',
      phone: '0988012345',
      whatsapp: '0988012345',
      rating: 4.6,
      reviewCount: 29,
      experience: 6,
      available: true,
      services: [
        { name: 'صيانة الحاسوب', price: 'من 150 جنيه' },
        { name: 'تركيب شبكات داخلية', price: 'من 500 جنيه' },
        { name: 'إزالة فيروسات', price: 'من 100 جنيه' },
        { name: 'تركيب أنظمة ومبيعات', price: 'حسب الاتفاق' }
      ],
      initials: 'يت',
      avatarColor: '#6366F1'
    },
    {
      id: 'p009',
      name: 'عبدالله حمزة موسى',
      specialty: 'فني صيانة أجهزة كهربائية',
      category: 'appliances',
      bio: 'خبرة 9 سنوات في صيانة وإصلاح الأجهزة الكهربائية المنزلية كالثلاجة والغسالة والتلفاز. أعمل باحتراف وأمانة.',
      location: 'شندي',
      area: 'حي الأمل',
      phone: '0999123456',
      whatsapp: '0999123456',
      rating: 4.5,
      reviewCount: 61,
      experience: 9,
      available: true,
      services: [
        { name: 'صيانة ثلاجة', price: 'من 200 جنيه' },
        { name: 'صيانة غسالة', price: 'من 250 جنيه' },
        { name: 'صيانة تلفاز', price: 'من 150 جنيه' },
        { name: 'صيانة ميكروويف وفرن', price: 'من 150 جنيه' }
      ],
      initials: 'عح',
      avatarColor: '#7C3AED'
    },
    {
      id: 'p010',
      name: 'مهند كمال أحمد',
      specialty: 'مقاول بناء وتشطيبات',
      category: 'construction',
      bio: 'مقاول معتمد متخصص في أعمال البناء والتشطيبات والدهانات وتركيب السيراميك. فريق عمل متكامل بخبرة أكثر من 15 عاماً.',
      location: 'شندي',
      area: 'المدينة القديمة',
      phone: '0911234567',
      whatsapp: '0911234567',
      rating: 4.8,
      reviewCount: 95,
      experience: 15,
      available: true,
      services: [
        { name: 'بناء وهيكل', price: 'حسب الاتفاق' },
        { name: 'تشطيب داخلي كامل', price: 'حسب الاتفاق' },
        { name: 'دهانات ديكور', price: 'من 1000 جنيه' },
        { name: 'تركيب سيراميك', price: 'من 50 جنيه/م²' }
      ],
      initials: 'مك',
      avatarColor: '#EF4444'
    },
    {
      id: 'p011',
      name: 'أسماء بابكر محمد',
      specialty: 'مدرسة لغة عربية وأسلامية',
      category: 'education',
      bio: 'معلمة لغة عربية للمراحل الدراسية الأولى والثانوية. حاصلة على ليسانس آداب قسم اللغة العربية. خبرة في التدريس المدرسي والخصوصي لأكثر من 10 سنوات.',
      location: 'شندي',
      area: 'حي الرياض',
      phone: '0922987654',
      whatsapp: '0922987654',
      rating: 4.9,
      reviewCount: 78,
      experience: 10,
      available: true,
      services: [
        { name: 'دروس لغة عربية (أساس)', price: 'من 100 جنيه/جلسة' },
        { name: 'دروس لغة عربية (شهادة)', price: 'من 250 جنيه/جلسة' },
        { name: 'تحفيظ قرآن كريم', price: 'من 150 جنيه/جلسة' },
        { name: 'مجموعات (أقل من 5)', price: 'من 80 جنيه/طالب' }
      ],
      initials: 'أب',
      avatarColor: '#7C3AED'
    },
    {
      id: 'p012',
      name: 'الطيب محمد عثمان',
      specialty: 'فني كهرباء صناعية',
      category: 'electricity',
      bio: 'فني كهرباء صناعية متخصص في الأنظمة الكهربائية للمصانع والمحلات الكبيرة. خبرة 12 سنة وعمل سابق في مصانع سودانية كبرى.',
      location: 'عطبرة',
      area: 'المنطقة الصناعية',
      phone: '0933876543',
      whatsapp: '0933876543',
      rating: 4.7,
      reviewCount: 43,
      experience: 12,
      available: true,
      services: [
        { name: 'تمديد كهربائي صناعي', price: 'حسب الاتفاق' },
        { name: 'تركيب لوحات ضخمة', price: 'من 2000 جنيه' },
        { name: 'صيانة أعطال صناعية', price: 'من 400 جنيه' },
        { name: 'تركيب مولدات كهرباء', price: 'من 1000 جنيه' }
      ],
      initials: 'طم',
      avatarColor: '#F59E0B'
    }
  ],

  // ========== REVIEWS ==========
  reviews: {
    'p001': [
      { id: 'r001', name: 'محمد سليمان', rating: 5, comment: 'عمل ممتاز وسريع. حل مشكلة كهرباء المنزل في وقت قياسي وبسعر مناسب. أنصح به بشدة.', date: '2026-10-15', initials: 'مس' },
      { id: 'r002', name: 'أم كلثوم أحمد', rating: 5, comment: 'متعاون جداً وأمين في عمله. ركب لي لوحة كهرباء جديدة واحترافية.', date: '2026-09-28', initials: 'أك' },
      { id: 'r003', name: 'الفاضل محمد', rating: 4, comment: 'خدمة جيدة، وصل في الموعد المحدد وأنهى العمل بسرعة.', date: '2026-09-10', initials: 'فم' }
    ],
    'p002': [
      { id: 'r004', name: 'عبدالرحمن أحمد', rating: 5, comment: 'ابني تحسن كثيراً في الرياضيات بعد الدروس مع الأستاذة سارة. شكراً جزيلاً.', date: '2026-10-20', initials: 'عأ' },
      { id: 'r005', name: 'ميساء خالد', rating: 5, comment: 'أسلوب تدريس رائع وصبور جداً مع الطلاب. أنصح بها بشدة.', date: '2026-10-05', initials: 'مخ' }
    ],
    'p005': [
      { id: 'r006', name: 'أحمد عبدالله', rating: 5, comment: 'ركّب لي المكيف بشكل احترافي وعمل ضمان. سعر عادل جداً.', date: '2026-11-01', initials: 'أع' },
      { id: 'r007', name: 'هند محمد', rating: 5, comment: 'ممتاز وسريع. أوصي به لكل من يريد صيانة موثوقة للتكييف.', date: '2026-10-15', initials: 'هم' }
    ]
  }
};

// ========== HELPER FUNCTIONS ==========

function getProvidersByCategory(categoryId) {
  return DALNI_DATA.providers.filter(p => p.category === categoryId);
}

function getProviderById(id) {
  return DALNI_DATA.providers.find(p => p.id === id) || null;
}

function getCategoryById(id) {
  return DALNI_DATA.categories.find(c => c.id === id) || null;
}

function getProviderReviews(providerId) {
  return DALNI_DATA.reviews[providerId] || [];
}

function searchProviders(query, categoryId, location) {
  let results = [...DALNI_DATA.providers];

  if (query && query.trim()) {
    const q = query.trim().toLowerCase();
    results = results.filter(p =>
      p.name.includes(q) ||
      p.specialty.toLowerCase().includes(q) ||
      p.bio.toLowerCase().includes(q) ||
      p.location.includes(q)
    );
  }

  if (categoryId && categoryId !== 'all') {
    results = results.filter(p => p.category === categoryId);
  }

  if (location && location !== 'all') {
    results = results.filter(p => p.location === location);
  }

  return results;
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<div class="stars" dir="ltr">';
  for (let i = 1; i <= 5; i++) {
    if (i <= full) {
      html += '<span class="star">★</span>';
    } else if (i === full + 1 && half) {
      html += '<span class="star">★</span>';
    } else {
      html += '<span class="star star-empty">☆</span>';
    }
  }
  html += '</div>';
  return html;
}

function formatPhone(phone) {
  return phone;
}

function getInitials(name) {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0];
  }
  return parts[0][0];
}

// Utility: Create provider card HTML
function createProviderCard(provider, onClick) {
  const category = getCategoryById(provider.category);
  const reviewsText = provider.reviewCount > 0 ? `(${provider.reviewCount})` : '';
  const availableText = provider.available ? 'متاح الآن' : 'غير متاح';
  const availableClass = provider.available ? '' : 'unavailable';

  return `
    <div class="provider-card" data-provider-id="${provider.id}" onclick="navigateToProvider('${provider.id}')">
      <div class="provider-card-header">
        <div class="provider-available-badge ${availableClass}">
          <span class="provider-available-dot"></span>
          ${availableText}
        </div>
        <div class="provider-card-avatar" style="background: linear-gradient(135deg, ${provider.avatarColor}, ${provider.avatarColor}cc)">
          ${provider.initials}
        </div>
        <div>
          <div class="provider-card-name">${provider.name}</div>
          <div class="provider-card-specialty">${provider.specialty}</div>
        </div>
      </div>
      <div class="provider-card-body">
        <div class="rating-display">
          ${generateStars(provider.rating)}
          <span class="rating-value">${provider.rating}</span>
          <span class="rating-count">${reviewsText}</span>
        </div>
        <div class="provider-card-info">
          <i data-lucide="map-pin"></i>
          ${provider.location} – ${provider.area}
        </div>
        <div class="provider-card-info">
          <i data-lucide="briefcase"></i>
          خبرة ${provider.experience} سنوات
        </div>
        ${category ? `<div class="provider-card-info">
          <i data-lucide="tag"></i>
          ${category.name}
        </div>` : ''}
      </div>
      <div class="provider-card-footer">
        <div class="provider-card-actions">
          <button class="btn btn-outline btn-sm" onclick="event.stopPropagation(); callProvider('${provider.phone}')">
            <i data-lucide="phone"></i> اتصال
          </button>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); navigateToProvider('${provider.id}')">
            عرض الملف
          </button>
        </div>
      </div>
    </div>
  `;
}

function createCategoryCard(cat) {
  return `
    <div class="category-card" style="--cat-color: ${cat.color}; --cat-bg: ${cat.bg}"
         onclick="navigateToCategory('${cat.id}')">
      <div class="category-icon-wrap">
        <i data-lucide="${cat.icon}"></i>
      </div>
      <div class="category-name">${cat.name}</div>
      <div class="category-count">${cat.count} مقدم خدمة</div>
    </div>
  `;
}
