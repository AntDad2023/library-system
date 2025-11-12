import { Request, Response } from 'express';
import { AdminService } from '../services/admin';
import { LoginRequest, ApiResponse } from '../../src/types';

// JWT认证中间件
export const authenticateAdmin = (req: Request, res: Response, next: any) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: '未提供认证令牌'
      });
    }

    const decoded = AdminService.verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: '认证令牌无效'
      });
    }

    (req as any).admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: '认证失败'
    });
  }
};

// 管理员登录
export const adminLogin = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const loginData: LoginRequest = req.body;
    
    if (!loginData.username || !loginData.password) {
      return res.status(400).json({
        success: false,
        message: '用户名和密码不能为空'
      });
    }

    const ipAddress = req.ip || req.connection.remoteAddress;
    const result = await AdminService.login(loginData, ipAddress);
    
    res.json(result);
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: '登录失败，请稍后重试'
    });
  }
};

// 获取管理员信息
export const getAdminProfile = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const admin = (req as any).admin;
    
    res.json({
      success: true,
      data: admin,
      message: '获取管理员信息成功'
    });
  } catch (error) {
    console.error('Get admin profile error:', error);
    res.status(500).json({
      success: false,
      message: '获取管理员信息失败'
    });
  }
};

// 获取用户登录记录
export const getUserLoginRecords = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { phone, limit } = req.query;
    const records = await AdminService.getUserLoginRecords(
      phone as string,
      limit ? parseInt(limit as string) : 100
    );
    
    res.json({
      success: true,
      data: records,
      message: '获取用户登录记录成功'
    });
  } catch (error) {
    console.error('Get user login records error:', error);
    res.status(500).json({
      success: false,
      message: '获取用户登录记录失败'
    });
  }
};

// 获取管理员操作日志
export const getAdminActionLogs = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { limit } = req.query;
    const logs = await AdminService.getAdminActionLogs(
      limit ? parseInt(limit as string) : 100
    );
    
    res.json({
      success: true,
      data: logs,
      message: '获取管理员操作日志成功'
    });
  } catch (error) {
    console.error('Get admin action logs error:', error);
    res.status(500).json({
      success: false,
      message: '获取管理员操作日志失败'
    });
  }
};

// 获取系统统计数据
export const getSystemStatistics = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const stats = await AdminService.getSystemStatistics();
    
    res.json({
      success: true,
      data: stats,
      message: '获取系统统计数据成功'
    });
  } catch (error) {
    console.error('Get system statistics error:', error);
    res.status(500).json({
      success: false,
      message: '获取系统统计数据失败'
    });
  }
};