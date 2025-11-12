import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { ApiResponse } from '../../src/types';

const JWT_SECRET = process.env.JWT_SECRET || 'library-admin-secret-key';

// 管理员登录（测试用）
export const adminLoginTest = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { username, password } = req.body;
    
    console.log('Login attempt:', { username, password });
    
    if (username === 'admin' && password === 'admin') {
      // 生成JWT令牌
      const token = jwt.sign(
        { 
          id: 1, 
          username: 'admin', 
          role: 'super_admin' 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      res.json({
        success: true,
        data: {
          token,
          user: {
            id: 1,
            username: 'admin',
            role: 'super_admin'
          }
        },
        message: '管理员登录成功'
      });
    } else {
      res.status(401).json({
        success: false,
        message: '用户名或密码错误'
      });
    }
  } catch (error) {
    console.error('Admin login test error:', error);
    res.status(500).json({
      success: false,
      message: '登录失败，请稍后重试'
    });
  }
};