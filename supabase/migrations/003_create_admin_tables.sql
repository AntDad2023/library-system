-- 创建管理员用户表
create table if not exists admin_users (
  id serial primary key,
  username varchar(50) unique not null,
  password_hash varchar(255) not null,
  role varchar(20) default 'admin' check (role in ('admin', 'super_admin')),
  last_login_at timestamp,
  login_count integer default 0,
  is_active boolean default true,
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp
);

-- 创建用户登录记录表
create table if not exists user_login_records (
  id serial primary key,
  user_phone varchar(20) not null,
  login_at timestamp default current_timestamp,
  ip_address varchar(45),
  user_agent text,
  login_type varchar(20) default 'borrow' check (login_type in ('borrow', 'return', 'query')),
  session_duration integer default 0 -- 会话时长（分钟）
);

-- 创建管理员操作日志表
create table if not exists admin_action_logs (
  id serial primary key,
  admin_id integer references admin_users(id),
  action varchar(100) not null,
  target_type varchar(50), -- 'book', 'category', 'user'
  target_id integer,
  old_values jsonb,
  new_values jsonb,
  ip_address varchar(45),
  created_at timestamp default current_timestamp
);

-- 插入默认管理员账号（用户名：admin，密码：admin）
-- 密码使用bcrypt加密：$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi 对应明文：admin
insert into admin_users (username, password_hash, role) values 
('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin');

-- 创建索引
CREATE INDEX idx_admin_users_username ON admin_users(username);
CREATE INDEX idx_admin_users_active ON admin_users(is_active);
CREATE INDEX idx_user_login_records_phone ON user_login_records(user_phone);
CREATE INDEX idx_user_login_records_time ON user_login_records(login_at);
CREATE INDEX idx_admin_action_logs_admin ON admin_action_logs(admin_id);
CREATE INDEX idx_admin_action_logs_time ON admin_action_logs(created_at);

-- 启用行级安全策略
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_login_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_action_logs ENABLE ROW LEVEL SECURITY;

-- 创建策略
CREATE POLICY "Allow anonymous read access" ON admin_users
  FOR SELECT USING (is_active = true);

CREATE POLICY "Allow anonymous insert" ON user_login_records
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous read" ON user_login_records
  FOR SELECT USING (true);

-- 授予权限
GRANT SELECT ON admin_users TO anon;
GRANT INSERT ON user_login_records TO anon;
GRANT SELECT ON user_login_records TO anon;
GRANT INSERT ON admin_action_logs TO anon;
GRANT SELECT ON admin_action_logs TO anon;