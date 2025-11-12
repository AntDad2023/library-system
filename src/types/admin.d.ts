export interface AdminUser {
    id: number;
    username: string;
    password_hash: string;
    role: 'admin' | 'super_admin';
    last_login_at?: string;
    login_count: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
export interface UserLoginRecord {
    id: number;
    user_phone: string;
    login_at: string;
    ip_address?: string;
    user_agent?: string;
    login_type: 'borrow' | 'return' | 'query';
    session_duration: number;
}
export interface AdminActionLog {
    id: number;
    admin_id: number;
    action: string;
    target_type?: string;
    target_id?: number;
    old_values?: any;
    new_values?: any;
    ip_address?: string;
    created_at: string;
    admin?: AdminUser;
}
export interface LoginRequest {
    username: string;
    password: string;
}
export interface LoginResponse {
    success: boolean;
    token?: string;
    user?: AdminUser;
    message?: string;
}
import { Book } from './index';
export interface StatisticsData {
    totalBooks: number;
    totalBorrowed: number;
    totalUsers: number;
    activeUsers: number;
    popularBooks: Array<{
        book: Book;
        borrowCount: number;
    }>;
    userPreferences: Array<{
        category: string;
        borrowCount: number;
    }>;
    dailyStats: Array<{
        date: string;
        borrowCount: number;
        returnCount: number;
    }>;
}
export interface DateRangeQuery {
    startDate: string;
    endDate: string;
    category?: number;
    userPhone?: string;
}
//# sourceMappingURL=admin.d.ts.map