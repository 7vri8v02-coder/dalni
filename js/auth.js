/**
 * DALNI – Auth Module
 * User authentication using LocalStorage
 */

const Auth = {
  // Storage keys
  USERS_KEY: 'dalni_users',
  SESSION_KEY: 'dalni_session',

  // Initialize default data
  init() {
    // Create admin user if not exists
    const users = this.getUsers();
    const adminExists = users.find(u => u.email === 'admin@dalni.com');

    if (!adminExists) {
      const admin = {
        id: 'admin_001',
        name: 'مشرف النظام',
        email: 'admin@dalni.com',
        phone: '0911000001',
        password: 'admin123',
        type: 'admin',
        createdAt: new Date().toISOString()
      };
      users.push(admin);
      this.saveUsers(users);
    }

    // Add demo provider if not exists
    const demoProvider = users.find(u => u.email === 'provider@dalni.com');
    if (!demoProvider) {
      const demo = {
        id: 'p001_user',
        name: 'أحمد محمد عبدالله',
        email: 'provider@dalni.com',
        phone: '0912345678',
        password: 'provider123',
        type: 'provider',
        providerId: 'p001',
        createdAt: new Date().toISOString()
      };
      users.push(demo);
      this.saveUsers(users);
    }

    // Add demo client
    const demoClient = users.find(u => u.email === 'client@dalni.com');
    if (!demoClient) {
      const demo = {
        id: 'client_001',
        name: 'عبدالرحمن أحمد',
        email: 'client@dalni.com',
        phone: '0944000001',
        password: 'client123',
        type: 'client',
        createdAt: new Date().toISOString()
      };
      users.push(demo);
      this.saveUsers(users);
    }
  },

  getUsers() {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  getCurrentUser() {
    const data = sessionStorage.getItem(this.SESSION_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  isLoggedIn() {
    return !!this.getCurrentUser();
  },

  login(emailOrPhone, password) {
    const users = this.getUsers();
    const user = users.find(u =>
      (u.email === emailOrPhone || u.phone === emailOrPhone) &&
      u.password === password
    );

    if (!user) {
      return { success: false, error: 'بيانات الدخول غير صحيحة. تحقق من البريد الإلكتروني/الهاتف وكلمة المرور.' };
    }

    const session = { ...user };
    delete session.password;
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    return { success: true, user: session };
  },

  register(data) {
    const users = this.getUsers();

    // Check duplicate email
    if (data.email && users.find(u => u.email === data.email)) {
      return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل.' };
    }

    // Check duplicate phone
    if (users.find(u => u.phone === data.phone)) {
      return { success: false, error: 'رقم الهاتف مستخدم بالفعل.' };
    }

    const newUser = {
      id: 'user_' + Date.now(),
      name: data.name,
      email: data.email || '',
      phone: data.phone,
      password: data.password,
      type: data.type || 'client',
      createdAt: new Date().toISOString()
    };

    // If registering as provider, also create a provider entry
    if (data.type === 'provider') {
      const newProvider = {
        id: 'p' + Date.now(),
        name: data.name,
        specialty: data.specialty || 'مقدم خدمة',
        category: data.category || 'it',
        bio: data.bio || '',
        location: data.location || 'شندي',
        area: '',
        phone: data.phone,
        whatsapp: data.phone,
        rating: 0,
        reviewCount: 0,
        experience: parseInt(data.experience) || 1,
        available: true,
        services: [],
        initials: getInitials(data.name),
        avatarColor: '#1D6FE8'
      };
      newUser.providerId = newProvider.id;
      DALNI_DATA.providers.push(newProvider);
    }

    users.push(newUser);
    this.saveUsers(users);

    const session = { ...newUser };
    delete session.password;
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

    return { success: true, user: session };
  },

  logout() {
    sessionStorage.removeItem(this.SESSION_KEY);
  },

  updateUser(updates) {
    const user = this.getCurrentUser();
    if (!user) return false;

    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return false;

    users[idx] = { ...users[idx], ...updates };
    this.saveUsers(users);

    const session = { ...users[idx] };
    delete session.password;
    sessionStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    return true;
  }
};
