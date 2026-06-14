// Social Authentication Service
import { googleSheetsService } from './googleSheets';
import { UserSessionService } from './cookies';

interface SocialUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'facebook' | 'apple';
}

class SocialAuthService {
  private googleClientId: string;
  private facebookAppId: string;
  private appleClientId: string;

  constructor() {
    this.googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    this.facebookAppId = import.meta.env.VITE_FACEBOOK_APP_ID;
    this.appleClientId = import.meta.env.VITE_APPLE_CLIENT_ID;
  }

  /**
   * Initialize Google Sign-In
   */
  async initializeGoogle(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window !== 'undefined' && !window.google) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = () => {
          window.google.accounts.id.initialize({
            client_id: this.googleClientId,
            callback: this.handleGoogleCallback.bind(this),
            auto_select: false,
            cancel_on_tap_outside: true
          });
          resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
      } else {
        resolve();
      }
    });
  }

  /**
   * Initialize Facebook SDK
   */
  async initializeFacebook(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window !== 'undefined' && !window.FB) {
        window.fbAsyncInit = () => {
          window.FB.init({
            appId: this.facebookAppId,
            cookie: true,
            xfbml: true,
            version: 'v18.0'
          });
          resolve();
        };

        const script = document.createElement('script');
        script.async = true;
        script.defer = true;
        script.crossOrigin = 'anonymous';
        script.src = 'https://connect.facebook.net/en_US/sdk.js';
        script.onerror = reject;
        document.head.appendChild(script);
      } else {
        resolve();
      }
    });
  }

  /**
   * Initialize Apple Sign-In
   */
  async initializeApple(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window !== 'undefined' && !window.AppleID) {
        const script = document.createElement('script');
        script.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';
        script.async = true;
        script.onload = () => {
          window.AppleID.auth.init({
            clientId: this.appleClientId,
            scope: 'name email',
            redirectURI: window.location.origin,
            state: 'signin',
            usePopup: true
          });
          resolve();
        };
        script.onerror = reject;
        document.head.appendChild(script);
      } else {
        resolve();
      }
    });
  }

  /**
   * Google Sign-In
   */
  async signInWithGoogle(): Promise<SocialUser | null> {
    try {
      await this.initializeGoogle();
      
      // Trigger Google Sign-In prompt
      window.google.accounts.id.prompt((notification: any) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log('Google Sign-In prompt not displayed');
        }
      });
      
      // Return null as sign-in is handled by callback
      return null;
    } catch (error: unknown) {
      console.error('❌ Google Sign-In failed:', error);
      return null;
    }
  }

  /**
   * Facebook Sign-In
   */
  async signInWithFacebook(): Promise<SocialUser | null> {
    try {
      await this.initializeFacebook();
      
      return new Promise((resolve) => {
        window.FB.login((response: any) => {
          if (response.authResponse) {
            window.FB.api('/me', { fields: 'name,email,picture' }, (userInfo: any) => {
              const user: SocialUser = {
                id: userInfo.id,
                name: userInfo.name,
                email: userInfo.email,
                avatar: userInfo.picture?.data?.url,
                provider: 'facebook'
              };
              resolve(user);
            });
          } else {
            resolve(null);
          }
        }, { scope: 'email' });
      });
    } catch (error: unknown) {
      console.error('❌ Facebook Sign-In failed:', error);
      return null;
    }
  }

  /**
   * Apple Sign-In
   */
  async signInWithApple(): Promise<SocialUser | null> {
    try {
      await this.initializeApple();
      
      const response = await window.AppleID.auth.signIn();
      
      if (response.authorization && response.user) {
        const user: SocialUser = {
          id: response.user.email,
          name: response.user.name ? `${response.user.name.firstName} ${response.user.name.lastName}` : 'Apple User',
          email: response.user.email,
          provider: 'apple'
        };
        return user;
      }
      
      return null;
    } catch (error: unknown) {
      console.error('❌ Apple Sign-In failed:', error);
      return null;
    }
  }

  /**
   * Handle Google callback
   */
  private async handleGoogleCallback(response: any): Promise<void> {
    try {
      const payload = this.parseJWT(response.credential);
      
      const user: SocialUser = {
        id: payload.sub,
        name: payload.name,
        email: payload.email,
        avatar: payload.picture,
        provider: 'google'
      };

      await this.handleSocialLogin(user);
    } catch (error: unknown) {
      console.error('❌ Google callback failed:', error);
    }
  }

  /**
   * Handle social login
   */
  private async handleSocialLogin(socialUser: SocialUser): Promise<void> {
    try {
      // Save to Google Sheets
      const userData = {
        id: socialUser.id,
        name: socialUser.name,
        email: socialUser.email,
        avatar: socialUser.avatar,
        loginMethod: socialUser.provider,
        createdAt: new Date().toISOString()
      };

      await googleSheetsService.saveUser(userData);
      
      // Save session to cookies
      UserSessionService.saveUserSession(userData, true);
      
      // Dispatch login event
      window.dispatchEvent(new CustomEvent('socialLoginSuccess', {
        detail: { user: userData, provider: socialUser.provider }
      }));

      console.log(`✅ ${socialUser.provider} login successful:`, socialUser.name);
    } catch (error: unknown) {
      console.error('❌ Social login failed:', error);
      window.dispatchEvent(new CustomEvent('socialLoginError', {
        detail: { error: (error as Error).message, provider: socialUser.provider }
      }));
    }
  }

  /**
   * Parse JWT token
   */
  private parseJWT(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (error: unknown) {
      console.error('❌ Failed to parse JWT:', error);
      return {};
    }
  }

  /**
   * Sign out from all providers
   */
  async signOut(): Promise<void> {
    try {
      // Google Sign-Out
      if (window.google?.accounts?.id) {
        window.google.accounts.id.disableAutoSelect();
      }

      // Facebook Sign-Out
      if (window.FB) {
        window.FB.logout();
      }

      // Clear user session
      UserSessionService.clearUserSession();
      
      console.log('✅ Signed out from all providers');
    } catch (error: unknown) {
      console.error('❌ Sign out failed:', error);
    }
  }
}

// Extend window object for TypeScript
declare global {
  interface Window {
    google: any;
    FB: any;
    fbAsyncInit: () => void;
    AppleID: any;
  }
}

export const socialAuthService = new SocialAuthService();
export { SocialAuthService };
