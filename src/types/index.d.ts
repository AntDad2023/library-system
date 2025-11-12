export interface Book {
    id: number;
    title: string;
    author: string;
    code: string;
    category_id: number;
    status: 'available' | 'borrowed';
    description?: string;
    cover_url?: string;
    created_at: string;
    updated_at: string;
    category?: Category;
}
export interface Category {
    id: number;
    name: string;
    description?: string;
    created_at: string;
}
export interface BorrowRecord {
    id: number;
    book_id: number;
    user_phone: string;
    borrow_date: string;
    return_date?: string;
    status: 'borrowed' | 'returned';
    created_at: string;
    book?: Book;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}
export interface BookQuery {
    category_id?: number;
    search?: string;
    status?: 'available' | 'borrowed';
    page?: number;
    limit?: number;
}
export interface BorrowRequest {
    book_id: number;
    user_phone: string;
}
export interface ReturnRequest {
    book_id: number;
    user_phone: string;
}
export * from './admin';
//# sourceMappingURL=index.d.ts.map