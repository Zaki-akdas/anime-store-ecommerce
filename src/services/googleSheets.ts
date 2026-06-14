// Google Sheets Service for User Data Storage
import type { User } from '../types';

interface UserData extends User {
  loginMethod?: 'email' | 'google' | 'facebook' | 'apple';
  lastLogin?: string;
  createdAt?: string;
  preferences?: Record<string, any>;
}

class GoogleSheetsService {
  private spreadsheetId: string;
  private apiKey: string;

  constructor() {
    this.spreadsheetId = import.meta.env.VITE_GOOGLE_SPREADSHEET_ID as any;
    this.apiKey = import.meta.env.VITE_GOOGLE_SHEETS_API_KEY as any;
  }

  /**
   * Returns true if required env variables are present
   */
  isConfigured(): boolean {
    return Boolean(this.spreadsheetId && this.apiKey);
  }

  /**
   * Initialize Google Sheets with headers if needed
   */
  async initializeSheet(): Promise<void> {
    try {
      const headers = [
        'ID',
        'Name', 
        'Email',
        'Phone',
        'Avatar',
        'Login Method',
        'Created At',
        'Last Login',
        'Preferences',
        'Address',
        'City',
        'State',
        'Zip Code',
        'Country'
      ];

      // Check if sheet exists and has headers
      const response = await this.getSheetData('A1:N1');
      
      if (!response || response.length === 0) {
        await this.appendToSheet([headers]);
        console.log('✅ Google Sheets initialized with headers');
      }
    } catch (error) {
      console.error('❌ Failed to initialize Google Sheets:', error);
    }
  }

  /**
   * Get data from Google Sheets
   */
  private async getSheetData(range: string): Promise<any[][]> {
    try {
  if (!this.isConfigured()) return [];
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${range}?key=${this.apiKey}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      return data.values || [];
    } catch (error) {
      console.error('❌ Failed to get sheet data:', error);
      return [];
    }
  }

  /**
   * Append data to Google Sheets
   */
  private async appendToSheet(values: any[][]): Promise<boolean> {
    try {
  if (!this.isConfigured()) return false;
  // For production, you'd need to implement proper OAuth2 flow
      // For now, we'll use a simple approach with service account
      
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/Sheet1:append?valueInputOption=RAW&key=${this.apiKey}`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: values
        })
      });

      return response.ok;
    } catch (error) {
      console.error('❌ Failed to append to sheet:', error);
      return false;
    }
  }

  /**
   * Save user data to Google Sheets
   */
  async saveUser(userData: UserData): Promise<boolean> {
    try {
  if (!this.isConfigured()) return false;
  const timestamp = new Date().toISOString();
      
      const row = [
        userData.id,
        userData.name,
        userData.email,
        userData.phone || '',
        userData.avatar || '',
        userData.loginMethod || 'email',
        userData.createdAt || timestamp,
        timestamp, // Last login
        JSON.stringify(userData.preferences || {}),
        userData.address || '',
        userData.city || '',
        userData.state || '',
        userData.zipCode || '',
        userData.country || ''
      ];

      const success = await this.appendToSheet([row]);
      
      if (success) {
        console.log('✅ User data saved to Google Sheets');
      }
      
      return success;
    } catch (error) {
      console.error('❌ Failed to save user to Google Sheets:', error);
      return false;
    }
  }

  /**
   * Find user by email in Google Sheets
   */
  async findUserByEmail(email: string): Promise<UserData | null> {
    try {
  if (!this.isConfigured()) return null;
  const data = await this.getSheetData('A:N');
      
      if (data.length < 2) return null; // No data or only headers
      
      const headers = data[0];
      const emailIndex = headers.indexOf('Email');
      
      if (emailIndex === -1) return null;
      
      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if (row[emailIndex] === email) {
          return {
            id: row[0],
            name: row[1],
            email: row[2],
            phone: row[3],
            avatar: row[4],
            loginMethod: row[5] as any,
            createdAt: row[6],
            lastLogin: row[7],
            preferences: JSON.parse(row[8] || '{}'),
            address: row[9],
            city: row[10],
            state: row[11],
            zipCode: row[12],
            country: row[13]
          };
        }
      }
      
      return null;
    } catch (error) {
      console.error('❌ Failed to find user in Google Sheets:', error);
      return null;
    }
  }

  /**
   * Update user's last login time
   */
  async updateLastLogin(email: string): Promise<boolean> {
    try {
      // For simplicity, we'll just add a new entry
      // In production, you'd want to update the existing row
      const user = await this.findUserByEmail(email);
      
      if (user) {
        user.lastLogin = new Date().toISOString();
        return await this.saveUser(user);
      }
      
      return false;
    } catch (error) {
      console.error('❌ Failed to update last login:', error);
      return false;
    }
  }
}

export const googleSheetsService = new GoogleSheetsService();
export { GoogleSheetsService };
