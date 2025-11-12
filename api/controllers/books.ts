import { Request, Response } from 'express';
import { BookService, CategoryService, BorrowService } from '../services/supabase';
import { ApiResponse, BookQuery, BorrowRequest, ReturnRequest } from '../../src/types';

// 图书控制器
export const getBooks = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const query: BookQuery = {
      category_id: req.query.category_id ? parseInt(req.query.category_id as string) : undefined,
      search: req.query.search as string,
      status: req.query.status as 'available' | 'borrowed',
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 20
    };

    const result = await BookService.getBooks(query);
    
    res.json({
      success: true,
      data: {
        books: result.books,
        pagination: result.pagination
      },
      message: '图书列表获取成功'
    });
  } catch (error) {
    console.error('Get books error:', error);
    res.status(500).json({
      success: false,
      error: '获取图书列表失败'
    });
  }
};

export const getBookById = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const id = parseInt(req.params.id);
    const book = await BookService.getBookById(id);
    
    res.json({
      success: true,
      data: book,
      message: '图书详情获取成功'
    });
  } catch (error) {
    console.error('Get book by id error:', error);
    res.status(500).json({
      success: false,
      error: '获取图书详情失败'
    });
  }
};

export const createBook = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const bookData = req.body;
    const book = await BookService.createBook(bookData);
    
    res.json({
      success: true,
      data: book,
      message: '图书创建成功'
    });
  } catch (error) {
    console.error('Create book error:', error);
    res.status(500).json({
      success: false,
      error: '创建图书失败'
    });
  }
};

export const updateBook = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const id = parseInt(req.params.id);
    const bookData = req.body;
    const book = await BookService.updateBook(id, bookData);
    
    res.json({
      success: true,
      data: book,
      message: '图书更新成功'
    });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({
      success: false,
      error: '更新图书失败'
    });
  }
};

export const deleteBook = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const id = parseInt(req.params.id);
    await BookService.deleteBook(id);
    
    res.json({
      success: true,
      message: '图书删除成功'
    });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({
      success: false,
      error: '删除图书失败'
    });
  }
};

// 分类控制器
export const getCategories = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const categories = await CategoryService.getCategories();
    
    res.json({
      success: true,
      data: categories,
      message: '分类列表获取成功'
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      error: '获取分类列表失败'
    });
  }
};

export const getCategoryById = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const id = parseInt(req.params.id);
    const category = await CategoryService.getCategoryById(id);
    
    res.json({
      success: true,
      data: category,
      message: '分类详情获取成功'
    });
  } catch (error) {
    console.error('Get category by id error:', error);
    res.status(500).json({
      success: false,
      error: '获取分类详情失败'
    });
  }
};

// 借阅控制器
export const borrowBook = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { book_id, user_phone }: BorrowRequest = req.body;
    
    if (!book_id || !user_phone) {
      return res.status(400).json({
        success: false,
        error: '缺少必要参数'
      });
    }

    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(user_phone)) {
      return res.status(400).json({
        success: false,
        error: '手机号格式不正确'
      });
    }

    const borrowRecord = await BorrowService.borrowBook(book_id, user_phone);
    
    res.json({
      success: true,
      data: borrowRecord,
      message: '借阅成功'
    });
  } catch (error: any) {
    console.error('Borrow book error:', error);
    res.status(400).json({
      success: false,
      error: error.message || '借阅失败'
    });
  }
};

export const returnBook = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { book_id, user_phone }: ReturnRequest = req.body;
    
    if (!book_id || !user_phone) {
      return res.status(400).json({
        success: false,
        error: '缺少必要参数'
      });
    }

    const borrowRecord = await BorrowService.returnBook(book_id, user_phone);
    
    res.json({
      success: true,
      data: borrowRecord,
      message: '归还成功'
    });
  } catch (error: any) {
    console.error('Return book error:', error);
    res.status(400).json({
      success: false,
      error: error.message || '归还失败'
    });
  }
};

export const getUserBorrowRecords = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { phone } = req.query;
    
    if (!phone) {
      return res.status(400).json({
        success: false,
        error: '手机号不能为空'
      });
    }

    const borrowRecords = await BorrowService.getUserBorrowRecords(phone as string);
    
    res.json({
      success: true,
      data: borrowRecords,
      message: '借阅记录获取成功'
    });
  } catch (error) {
    console.error('Get user borrow records error:', error);
    res.status(500).json({
      success: false,
      error: '获取借阅记录失败'
    });
  }
};

// 分类管理控制器
export const createCategory = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: '分类名称不能为空'
      });
    }

    const category = await CategoryService.createCategory(name, description);
    
    res.json({
      success: true,
      data: category,
      message: '分类创建成功'
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({
      success: false,
      error: '创建分类失败'
    });
  }
};

export const updateCategory = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: '分类名称不能为空'
      });
    }

    const category = await CategoryService.updateCategory(parseInt(id), name, description);
    
    res.json({
      success: true,
      data: category,
      message: '分类更新成功'
    });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({
      success: false,
      error: '更新分类失败'
    });
  }
};

export const deleteCategory = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const { id } = req.params;
    
    await CategoryService.deleteCategory(parseInt(id));
    
    res.json({
      success: true,
      message: '分类删除成功'
    });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({
      success: false,
      error: '删除分类失败'
    });
  }
};

export const getAllBorrowRecords = async (req: Request, res: Response<ApiResponse<any>>) => {
  try {
    const borrowRecords = await BorrowService.getAllBorrowRecords();
    
    res.json({
      success: true,
      data: borrowRecords,
      message: '借阅记录获取成功'
    });
  } catch (error) {
    console.error('Get all borrow records error:', error);
    res.status(500).json({
      success: false,
      error: '获取借阅记录失败'
    });
  }
};