import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabase } from './supabase';
import { AdminUser, UserLoginRecord, AdminActionLog, LoginRequest, LoginResponse } from '../../src/types/admin';

const JWT_SECRET = process.env.JWT_SECRET || 'library-admin-secret-key';

export class AdminService {
  // 管理员登录
  static async login(loginData: LoginRequest, ipAddress?: string): Promise<LoginResponse> {
    try {
      console.log('Login attempt:', loginData);
      
      // 查找管理员
      const { data: admin, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('username', loginData.username)
        .eq('is_active', true)
        .single();

      console.log('Admin found:', admin);
      console.log('Error:', error);

      if (error || !admin) {
        return {
          success: false,
          message: '用户名或密码错误'
        };
      }

      // 验证密码
      console.log('Verifying password against:', admin.password_hash);
      const isPasswordValid = await bcrypt.compare(loginData.password, admin.password_hash);
      console.log('Password valid:', isPasswordValid);
      
      if (!isPasswordValid) {
        return {
          success: false,
          message: '用户名或密码错误'
        };
      }

      // 更新登录信息
      await supabase
        .from('admin_users')
        .update({
          last_login_at: new Date().toISOString(),
          login_count: admin.login_count + 1
        })
        .eq('id', admin.id);

      // 生成JWT令牌
      const token = jwt.sign(
        { 
          id: admin.id, 
          username: admin.username, 
          role: admin.role 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      // 移除密码字段
      const { password_hash, ...adminWithoutPassword } = admin;

      return {
        success: true,
        token,
        user: adminWithoutPassword as AdminUser
      };
    } catch (error) {
      console.error('Admin login error:', error);
      return {
        success: false,
        message: '登录失败，请稍后重试'
      };
    }
  }

  // 验证JWT令牌
  static verifyToken(token: string): any {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return null;
    }
  }

  // 记录管理员操作日志
  static async logAdminAction(
    adminId: number,
    action: string,
    targetType?: string,
    targetId?: number,
    oldValues?: any,
    newValues?: any,
    ipAddress?: string
  ): Promise<void> {
    try {
      await supabase.from('admin_action_logs').insert([{
        admin_id: adminId,
        action,
        target_type: targetType,
        target_id: targetId,
        old_values: oldValues,
        new_values: newValues,
        ip_address: ipAddress
      }]);
    } catch (error) {
      console.error('Log admin action error:', error);
    }
  }

  // 记录用户登录
  static async logUserLogin(
    userPhone: string,
    loginType: 'borrow' | 'return' | 'query',
    ipAddress?: string,
    userAgent?: string
  ): Promise<void> {
    try {
      await supabase.from('user_login_records').insert([{
        user_phone: userPhone,
        login_type: loginType,
        ip_address: ipAddress,
        user_agent: userAgent
      }]);
    } catch (error) {
      console.error('Log user login error:', error);
    }
  }

  // 获取管理员列表
  static async getAdminUsers(): Promise<AdminUser[]> {
    try {
      const { data, error } = await supabase
        .from('admin_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(({ password_hash, ...admin }) => admin) as AdminUser[];
    } catch (error) {
      console.error('Get admin users error:', error);
      throw error;
    }
  }

  // 获取用户登录记录
  static async getUserLoginRecords(phone?: string, limit = 100): Promise<UserLoginRecord[]> {
    try {
      let query = supabase
        .from('user_login_records')
        .select('*')
        .order('login_at', { ascending: false })
        .limit(limit);

      if (phone) {
        query = query.eq('user_phone', phone);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as UserLoginRecord[];
    } catch (error) {
      console.error('Get user login records error:', error);
      throw error;
    }
  }

  // 获取管理员操作日志
  static async getAdminActionLogs(limit = 100): Promise<AdminActionLog[]> {
    try {
      const { data, error } = await supabase
        .from('admin_action_logs')
        .select(`*, admin:admin_users(id, username)`)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data as AdminActionLog[];
    } catch (error) {
      console.error('Get admin action logs error:', error);
      throw error;
    }
  }

  // 获取系统统计数据
  static async getSystemStatistics(): Promise<any> {
    try {
      // 获取总图书数
      const { count: totalBooks } = await supabase
        .from('books')
        .select('*', { count: 'exact', head: true });

      // 获取已借出图书数
      const { count: totalBorrowed } = await supabase
        .from('books')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'borrowed');

      // 获取总用户数（基于借阅记录）
      const { data: userData } = await supabase
        .from('borrow_records')
        .select('user_phone')
        .order('created_at', { ascending: false })
        .limit(1000);

      const uniqueUsers = new Set(userData?.map(record => record.user_phone) || []);
      const totalUsers = uniqueUsers.size;

      // 获取活跃用户数（最近30天）
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data: activeUserData } = await supabase
        .from('borrow_records')
        .select('user_phone')
        .gte('created_at', thirtyDaysAgo.toISOString())
        .order('created_at', { ascending: false });

      const activeUsers = new Set(activeUserData?.map(record => record.user_phone) || []).size;

      return {
        totalBooks: totalBooks || 0,
        totalBorrowed: totalBorrowed || 0,
        totalUsers,
        activeUsers
      };
    } catch (error) {
      console.error('Get system statistics error:', error);
      return {
        totalBooks: 0,
        totalBorrowed: 0,
        totalUsers: 0,
        activeUsers: 0
      };
    }
  }
}