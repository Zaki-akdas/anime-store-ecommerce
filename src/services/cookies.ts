// Cookie Service for User Session Persistence
interface CookieOptions {
  expires?: number; // Days
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
}

class CookieService {
  /**
   * Set a cookie
   */
  static set(name: string, value: string, options: CookieOptions = {}): void {
    const defaults: CookieOptions = {
      expires: 30, // 30 days
      path: '/',
      secure: window.location.protocol === 'https:',
      sameSite: 'lax'
    };

    const opts = { ...defaults, ...options };
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

    if (opts.expires) {
      const date = new Date();
      date.setTime(date.getTime() + (opts.expires * 24 * 60 * 60 * 1000));
      cookieString += `; expires=${date.toUTCString()}`;
    }

    if (opts.path) {
      cookieString += `; path=${opts.path}`;
    }

    if (opts.domain) {
      cookieString += `; domain=${opts.domain}`;
    }

    if (opts.secure) {
      cookieString += `; secure`;
    }

    if (opts.sameSite) {
      cookieString += `; samesite=${opts.sameSite}`;
    }

    document.cookie = cookieString;
  }

  /**
   * Get a cookie value
   */
  static get(name: string): string | null {
    const nameEQ = encodeURIComponent(name) + '=';
    const cookies = document.cookie.split(';');

    for (const cookie of cookies) {
      const c = cookie.trim();
      if (c.indexOf(nameEQ) === 0) {
        return decodeURIComponent(c.substring(nameEQ.length));
      }
    }

    return null;
  }

  /**
   * Remove a cookie
   */
  static remove(name: string, options: Omit<CookieOptions, 'expires'> = {}): void {
    this.set(name, '', { ...options, expires: -1 });
  }

  /**
   * Check if a cookie exists
   */
  static exists(name: string): boolean {
    return this.get(name) !== null;
  }

  /**
   * Get all cookies as an object
   */
  static getAll(): Record<string, string> {
    const cookies: Record<string, string> = {};
    const cookieArray = document.cookie.split(';');

    for (const cookie of cookieArray) {
      const [name, value] = cookie.trim().split('=');
      if (name && value) {
        cookies[decodeURIComponent(name)] = decodeURIComponent(value);
      }
    }

    return cookies;
  }

  /**
   * Clear all cookies
   */
  static clearAll(): void {
  const cookies = this.getAll();
  Object.keys(cookies).forEach(name => {
      this.remove(name);
    });
  }
}

// User session specific methods
export class UserSessionService {
  private static readonly USER_SESSION_KEY = 'anime_store_user_session';
  private static readonly USER_PREFERENCES_KEY = 'anime_store_user_preferences';
  private static readonly REMEMBER_ME_KEY = 'anime_store_remember_me';

  /**
   * Save user session
   */
  static saveUserSession(user: any, rememberMe: boolean = false): void {
    const sessionData = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      avatar: user.avatar,
      lastLogin: new Date().toISOString(),
      loginMethod: user.loginMethod || 'email'
    };

    const expires = rememberMe ? 30 : 1; // 30 days if remember me, 1 day otherwise

    CookieService.set(this.USER_SESSION_KEY, JSON.stringify(sessionData), { expires });
    CookieService.set(this.REMEMBER_ME_KEY, rememberMe.toString(), { expires });

  if (import.meta.env.DEV) console.log('✅ User session saved to cookies');
  }

  /**
   * Get user session
   */
  static getUserSession(): any | null {
    try {
      const sessionData = CookieService.get(this.USER_SESSION_KEY);
      
      if (sessionData) {
        const user = JSON.parse(sessionData);
  if (import.meta.env.DEV) console.log('✅ User session loaded from cookies');
        return user;
      }
    } catch (error) {
  if (import.meta.env.DEV) console.error('❌ Failed to load user session from cookies:', error);
    }

    return null;
  }

  /**
   * Save user preferences
   */
  static saveUserPreferences(preferences: Record<string, any>): void {
    CookieService.set(this.USER_PREFERENCES_KEY, JSON.stringify(preferences), { expires: 365 });
  if (import.meta.env.DEV) console.log('✅ User preferences saved to cookies');
  }

  /**
   * Get user preferences
   */
  static getUserPreferences(): Record<string, any> {
    try {
      const preferences = CookieService.get(this.USER_PREFERENCES_KEY);
      
      if (preferences) {
        return JSON.parse(preferences);
      }
    } catch (error) {
  if (import.meta.env.DEV) console.error('❌ Failed to load user preferences from cookies:', error);
    }

    return {};
  }

  /**
   * Check if user should be remembered
   */
  static shouldRememberUser(): boolean {
    const rememberMe = CookieService.get(this.REMEMBER_ME_KEY);
    return rememberMe === 'true';
  }

  /**
   * Clear user session
   */
  static clearUserSession(): void {
    CookieService.remove(this.USER_SESSION_KEY);
    CookieService.remove(this.REMEMBER_ME_KEY);
  if (import.meta.env.DEV) console.log('✅ User session cleared from cookies');
  }

  /**
   * Update user session with new data
   */
  static updateUserSession(updates: Partial<any>): void {
    const currentSession = this.getUserSession();
    
    if (currentSession) {
      const updatedSession = { ...currentSession, ...updates };
      const rememberMe = this.shouldRememberUser();
      this.saveUserSession(updatedSession, rememberMe);
    }
  }
}

export { CookieService };
