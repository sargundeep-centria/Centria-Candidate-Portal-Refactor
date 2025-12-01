/**
 * API Client
 *
 * Centralized wrapper for backend API communication.
 * Demonstrates Single Responsibility Principle - only handles HTTP requests.
 * Provides type-safe API calls with consistent error handling.
 */

export interface APIResponse<T = any> {
  ok: boolean;
  data?: T;
  error?: string;
  status: number;
}

export interface I9Status {
  completed: boolean;
  section1_done: boolean;
  section2_done: boolean;
  last_updated: string | null;
  status_message: string;
}

export interface TechConnectStatus {
  logged_in: boolean;
  last_login: string | null;
  status_message: string;
}

export class APIClient {
  private baseURL: string;

  constructor(baseURL: string = '') {
    this.baseURL = baseURL;
  }

  /**
   * Generic GET request
   */
  async get<T = any>(endpoint: string): Promise<APIResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      return {
        ok: response.ok,
        data: response.ok ? data : undefined,
        error: response.ok ? undefined : (data.detail || data.message || 'Request failed'),
        status: response.status,
      };
    } catch (error) {
      console.error('[APIClient] GET request failed:', endpoint, error);
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0,
      };
    }
  }

  /**
   * Generic POST request
   */
  async post<T = any>(endpoint: string, body: any): Promise<APIResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      return {
        ok: response.ok,
        data: response.ok ? data : undefined,
        error: response.ok ? undefined : (data.detail || data.message || 'Request failed'),
        status: response.status,
      };
    } catch (error) {
      console.error('[APIClient] POST request failed:', endpoint, error);
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0,
      };
    }
  }

  /**
   * Generic PUT request
   */
  async put<T = any>(endpoint: string, body: any): Promise<APIResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      return {
        ok: response.ok,
        data: response.ok ? data : undefined,
        error: response.ok ? undefined : (data.detail || data.message || 'Request failed'),
        status: response.status,
      };
    } catch (error) {
      console.error('[APIClient] PUT request failed:', endpoint, error);
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0,
      };
    }
  }

  /**
   * Generic DELETE request
   */
  async delete<T = any>(endpoint: string): Promise<APIResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      return {
        ok: response.ok,
        data: response.ok ? data : undefined,
        error: response.ok ? undefined : (data.detail || data.message || 'Request failed'),
        status: response.status,
      };
    } catch (error) {
      console.error('[APIClient] DELETE request failed:', endpoint, error);
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Network error',
        status: 0,
      };
    }
  }

  /**
   * Get VAPI public key
   */
  async getVAPIPublicKey(): Promise<string | null> {
    const response = await this.get<{ publicKey: string }>('/api/vapi-public-key');
    if (response.ok && response.data) {
      return response.data.publicKey;
    }
    console.error('[APIClient] Failed to get VAPI public key:', response.error);
    return null;
  }

  /**
   * Get VAPI configuration
   */
  async getVAPIConfig(): Promise<{ assistantId: string } | null> {
    const response = await this.get<{ assistantId: string }>('/api/vapi-config');
    if (response.ok && response.data) {
      return response.data;
    }
    console.error('[APIClient] Failed to get VAPI config:', response.error);
    return null;
  }

  /**
   * Verify section completion
   */
  async verifySection(deckId: string): Promise<{ verified: boolean }> {
    const response = await this.post<{ verified: boolean }>('/api/verify-section', {
      deck_id: deckId,
    });
    if (response.ok && response.data) {
      return response.data;
    }
    console.error('[APIClient] Failed to verify section:', response.error);
    return { verified: false };
  }

  /**
   * Get I-9 completion status
   * Returns the current I-9 status for the user
   */
  async getI9Status(): Promise<I9Status | null> {
    const response = await this.get<I9Status>('/api/i9-status');
    if (response.ok && response.data) {
      console.log('[APIClient] I-9 status retrieved:', response.data);
      return response.data;
    }
    console.error('[APIClient] Failed to get I-9 status:', response.error);
    return null;
  }

  /**
   * Get Tech Connect login status
   * Returns whether the user is currently logged into Tech Connect
   */
  async getTechConnectStatus(): Promise<TechConnectStatus | null> {
    const response = await this.get<TechConnectStatus>('/api/tech-connect-status');
    if (response.ok && response.data) {
      console.log('[APIClient] Tech Connect status retrieved:', response.data);
      return response.data;
    }
    console.error('[APIClient] Failed to get Tech Connect status:', response.error);
    return null;
  }
}
