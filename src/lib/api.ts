const API_BASE_URL = 'http://192.168.1.5:8080';

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  requiresAuth?: boolean;
}

class ApiService {
  private getToken(): string | null {
    return localStorage.getItem('admin_token');
  }

  async request<T>(endpoint: string, options: ApiOptions = {}): Promise<T> {
    const { method = 'GET', body, requiresAuth = true } = options;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (requiresAuth) {
      const token = this.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const url = `${API_BASE_URL}${endpoint}`;
    console.log(`[API] ${method} ${url}`, body ? { body } : '');

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        mode: 'cors',
      });

      console.log(`[API] Response status: ${response.status}`);

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Request failed' }));
        console.error(`[API] Error:`, error);
        throw new Error(error.message || `HTTP error ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error(`[API] Network error:`, error);
      throw error;
    }
  }

  // Auth - OTP based
  async sendOtp(phone: string) {
    return this.request<{ message: string }>(
      '/auth/send-otp',
      { method: 'POST', body: { phone }, requiresAuth: false }
    );
  }

  async verifyOtp(phone: string, otp: string) {
    return this.request<{ token: string; user: { id: string; role: string; phone: string } }>(
      '/auth/verify-otp',
      { method: 'POST', body: { phone, otp }, requiresAuth: false }
    );
  }

  // Dashboard Stats
  async getStats() {
    return this.request<{
      totalUsers: number;
      totalListeners: number;
      activeListeners: number;
      pendingPayouts: number;
    }>('/admin/stats');
  }

  // Users
  async getUsers() {
    return this.request<Array<{
      _id: string;
      phone: string;
      role: string;
      createdAt: string;
    }>>('/admin/users');
  }

  async promoteToListener(userId: string) {
    return this.request(`/admin/users/${userId}/promote`, { method: 'PATCH' });
  }

  // Listeners
  async getListeners() {
    return this.request<Array<{
      _id: string;
      phone: string;
      bio?: string;
      languages?: string[];
      isVerified: boolean;
      isOnline?: boolean;
      createdAt: string;
    }>>('/admin/listeners');
  }

  async toggleListenerVerification(listenerId: string) {
    return this.request(`/admin/listeners/${listenerId}/verify`, { method: 'PATCH' });
  }

  async toggleListenerStatus(listenerId: string) {
    return this.request(`/admin/listeners/${listenerId}/status`, { method: 'PATCH' });
  }

  // Payouts
  async getPayouts() {
    return this.request<Array<{
      _id: string;
      listenerId: {
        _id: string;
        phone: string;
        bio?: string;
      };
      amount: number;
      upiId: string;
      status: 'PENDING' | 'COMPLETED' | 'REJECTED';
      requestedAt: string;
    }>>('/admin/payouts');
  }

  async completePayout(payoutId: string) {
    return this.request(`/admin/payouts/${payoutId}/complete`, { method: 'PATCH' });
  }

  async rejectPayout(payoutId: string) {
    return this.request(`/admin/payouts/${payoutId}/reject`, { method: 'PATCH' });
  }
}

export const api = new ApiService();
