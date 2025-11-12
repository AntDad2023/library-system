import { Request, Response } from 'express';
import { StatisticsService } from '../services/statistics';
import { ApiResponse } from '../../src/types';

// 获取热门图书统计
export const getPopularBooks = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { limit, startDate, endDate } = req.query;
    
    const popularBooks = await StatisticsService.getPopularBooks(
      limit ? parseInt(limit as string) : 10,
      startDate as string,
      endDate as string
    );
    
    res.json({
      success: true,
      data: popularBooks,
      message: '获取热门图书统计成功'
    });
  } catch (error) {
    console.error('Get popular books error:', error);
    res.status(500).json({
      success: false,
      error: '获取热门图书统计失败'
    });
  }
};

// 获取用户阅读偏好
export const getUserPreferences = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { limit } = req.query;
    
    const preferences = await StatisticsService.getUserPreferences(
      limit ? parseInt(limit as string) : 10
    );
    
    res.json({
      success: true,
      data: preferences,
      message: '获取用户阅读偏好成功'
    });
  } catch (error) {
    console.error('Get user preferences error:', error);
    res.status(500).json({
      success: false,
      error: '获取用户阅读偏好失败'
    });
  }
};

// 获取每日借阅统计
export const getDailyStats = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { days } = req.query;
    
    const dailyStats = await StatisticsService.getDailyStats(
      days ? parseInt(days as string) : 30
    );
    
    res.json({
      success: true,
      data: dailyStats,
      message: '获取每日借阅统计成功'
    });
  } catch (error) {
    console.error('Get daily stats error:', error);
    res.status(500).json({
      success: false,
      error: '获取每日借阅统计失败'
    });
  }
};

// 获取用户阅读统计
export const getUserReadingStats = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { limit } = req.query;
    
    const userStats = await StatisticsService.getUserReadingStats(
      limit ? parseInt(limit as string) : 20
    );
    
    res.json({
      success: true,
      data: userStats,
      message: '获取用户阅读统计成功'
    });
  } catch (error) {
    console.error('Get user reading stats error:', error);
    res.status(500).json({
      success: false,
      error: '获取用户阅读统计失败'
    });
  }
};

// 获取时间段统计
export const getTimeRangeStats = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: '请提供开始日期和结束日期'
      });
    }
    
    const stats = await StatisticsService.getTimeRangeStats(
      startDate as string,
      endDate as string
    );
    
    res.json({
      success: true,
      data: stats,
      message: '获取时间段统计成功'
    });
  } catch (error) {
    console.error('Get time range stats error:', error);
    res.status(500).json({
      success: false,
      error: '获取时间段统计失败'
    });
  }
};