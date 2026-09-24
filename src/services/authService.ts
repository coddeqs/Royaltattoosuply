import { User, UserRole } from '../types';

interface StoredUserRecord extends User {
  passwordHash: string;
}

const USERS_STORAGE_KEY = 'royal_registered_users_v1';
const ACTIVE_USER_KEY = 'royal_active_user_v1';

const DEFAULT_USERS: StoredUserRecord[] = [
  {
    id: 'user-admin-1',
    name: 'Diretoria Royal',
    email: 'admin@royaltattoo.com.br',
    phone: '(61) 99664-9937',
    role: 'admin',
    createdAt: '2026-01-10T10:00:00.000Z',
    passwordHash: 'admin123'
  },
  {
    id: 'user-admin-2',
    name: 'Gestão Tattoo & Supply',
    email: 'tattooesupply@gmail.com',
    phone: '(61) 99664-9937',
    role: 'admin',
    createdAt: '2026-01-15T12:00:00.000Z',
    passwordHash: 'admin123'
  },
  {
    id: 'user-customer-1',
    name: 'Gabriel Silveira (Tatuador)',
    email: 'gabriel.tatuador@gmail.com',
    phone: '(61) 98122-3344',
    role: 'customer',
    createdAt: '2026-02-01T15:30:00.000Z',
    passwordHash: '123456'
  }
];

class AuthService {
  private listeners: ((user: User | null) => void)[] = [];

  constructor() {
    this.ensureInitialized();
  }

  private ensureInitialized() {
    try {
      const stored = localStorage.getItem(USERS_STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      }
    } catch (e) {
      console.error('Erro ao inicializar auth storage:', e);
    }
  }

  private getStoredUsers(): StoredUserRecord[] {
    try {
      const raw = localStorage.getItem(USERS_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_USERS;
  }

  private saveStoredUsers(users: StoredUserRecord[]) {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (e) {
      console.error(e);
    }
  }

  public getCurrentUser(): User | null {
    try {
      const raw = localStorage.getItem(ACTIVE_USER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          id: parsed.id,
          name: parsed.name,
          email: parsed.email,
          phone: parsed.phone,
          role: parsed.role,
          createdAt: parsed.createdAt
        };
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  }

  private setActiveUser(user: User | null) {
    try {
      if (user) {
        localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(ACTIVE_USER_KEY);
      }
    } catch (e) {
      console.error(e);
    }
    this.notify(user);
  }

  public async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    const users = this.getStoredUsers();

    const found = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return { success: false, error: 'E-mail não cadastrado em nossa base.' };
    }

    if (found.passwordHash !== password.trim()) {
      return { success: false, error: 'Senha incorreta. Verifique os dados digitados.' };
    }

    const sanitizedUser: User = {
      id: found.id,
      name: found.name,
      email: found.email,
      phone: found.phone,
      role: found.role,
      createdAt: found.createdAt
    };

    this.setActiveUser(sanitizedUser);
    return { success: true, user: sanitizedUser };
  }

  public async register(data: { name: string; email: string; phone?: string; password: string }): Promise<{ success: boolean; user?: User; error?: string }> {
    const cleanEmail = data.email.trim().toLowerCase();
    if (!cleanEmail || !data.password.trim() || !data.name.trim()) {
      return { success: false, error: 'Preencha todos os campos obrigatórios.' };
    }

    const users = this.getStoredUsers();
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { success: false, error: 'Este e-mail já está cadastrado. Faça login com suas credenciais.' };
    }

    const newUser: StoredUserRecord = {
      id: 'user-' + Date.now(),
      name: data.name.trim(),
      email: cleanEmail,
      phone: data.phone?.trim() || '',
      role: cleanEmail.includes('admin') || cleanEmail === 'tattooesupply@gmail.com' ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
      passwordHash: data.password.trim()
    };

    users.push(newUser);
    this.saveStoredUsers(users);

    const sanitized: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      createdAt: newUser.createdAt
    };

    this.setActiveUser(sanitized);
    return { success: true, user: sanitized };
  }

  public logout(): void {
    this.setActiveUser(null);
  }

  public loginAsDemoAdmin(): User {
    const users = this.getStoredUsers();
    const admin = users.find(u => u.role === 'admin') || DEFAULT_USERS[0];
    const sanitized: User = {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      role: 'admin',
      createdAt: admin.createdAt
    };
    this.setActiveUser(sanitized);
    return sanitized;
  }

  public loginAsDemoCustomer(): User {
    const users = this.getStoredUsers();
    const customer = users.find(u => u.role === 'customer') || DEFAULT_USERS[2];
    const sanitized: User = {
      id: customer.id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      role: 'customer',
      createdAt: customer.createdAt
    };
    this.setActiveUser(sanitized);
    return sanitized;
  }

  public getAllUsers(): User[] {
    return this.getStoredUsers().map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      createdAt: u.createdAt
    }));
  }

  public toggleUserRole(userId: string): User | null {
    const users = this.getStoredUsers();
    const target = users.find(u => u.id === userId);
    if (!target) return null;

    target.role = target.role === 'admin' ? 'customer' : 'admin';
    this.saveStoredUsers(users);

    const currentUser = this.getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      currentUser.role = target.role;
      this.setActiveUser(currentUser);
    }

    return {
      id: target.id,
      name: target.name,
      email: target.email,
      phone: target.phone,
      role: target.role,
      createdAt: target.createdAt
    };
  }

  public subscribe(callback: (user: User | null) => void): () => void {
    this.listeners.push(callback);
    callback(this.getCurrentUser());
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify(user: User | null) {
    this.listeners.forEach(cb => cb(user));
  }
}

export const authService = new AuthService();
