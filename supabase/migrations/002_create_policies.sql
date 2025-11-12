-- 启用行级安全策略
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrow_records ENABLE ROW LEVEL SECURITY;

-- 创建策略：允许匿名用户读取分类
CREATE POLICY "Allow anonymous read access" ON categories
  FOR SELECT USING (true);

-- 创建策略：允许匿名用户读取图书
CREATE POLICY "Allow anonymous read access" ON books
  FOR SELECT USING (true);

-- 创建策略：允许匿名用户创建借阅记录
CREATE POLICY "Allow anonymous borrow" ON borrow_records
  FOR INSERT WITH CHECK (true);

-- 创建策略：允许匿名用户更新自己的借阅记录（归还）
CREATE POLICY "Allow anonymous update own borrow" ON borrow_records
  FOR UPDATE USING (user_phone = current_setting('app.current_user_phone', true))
  WITH CHECK (true);

-- 创建策略：允许匿名用户查看自己的借阅记录
CREATE POLICY "Allow anonymous view own borrow" ON borrow_records
  FOR SELECT USING (user_phone = current_setting('app.current_user_phone', true));

-- 授予权限
GRANT SELECT ON categories TO anon;
GRANT SELECT ON books TO anon;
GRANT INSERT ON borrow_records TO anon;
GRANT UPDATE ON borrow_records TO anon;
GRANT SELECT ON borrow_records TO anon;

-- 创建函数：更新图书状态
CREATE OR REPLACE FUNCTION update_book_status()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'borrowed' THEN
    UPDATE books SET status = 'borrowed', updated_at = CURRENT_TIMESTAMP WHERE id = NEW.book_id;
  ELSIF NEW.status = 'returned' THEN
    UPDATE books SET status = 'available', updated_at = CURRENT_TIMESTAMP WHERE id = NEW.book_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器：借阅状态变化时更新图书状态
CREATE TRIGGER trigger_update_book_status
  AFTER INSERT OR UPDATE OF status ON borrow_records
  FOR EACH ROW
  EXECUTE FUNCTION update_book_status();

-- 创建函数：检查图书是否可借
CREATE OR REPLACE FUNCTION check_book_availability()
RETURNS TRIGGER AS $$
DECLARE
  book_status VARCHAR(20);
BEGIN
  SELECT status INTO book_status FROM books WHERE id = NEW.book_id;
  IF book_status != 'available' THEN
    RAISE EXCEPTION '图书已被借出，无法借阅';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 创建触发器：借阅前检查图书状态
CREATE TRIGGER trigger_check_book_availability
  BEFORE INSERT ON borrow_records
  FOR EACH ROW
  WHEN (NEW.status = 'borrowed')
  EXECUTE FUNCTION check_book_availability();