-- 创建分类表
create table if not exists categories (
  id serial primary key,
  name varchar(100) not null unique,
  description text,
  created_at timestamp default current_timestamp
);

-- 创建图书表
create table if not exists books (
  id serial primary key,
  title varchar(255) not null,
  author varchar(255) not null,
  code varchar(50) unique not null,
  category_id integer references categories(id) on delete set null,
  status varchar(20) default 'available' check (status in ('available', 'borrowed')),
  description text,
  cover_url varchar(500),
  created_at timestamp default current_timestamp,
  updated_at timestamp default current_timestamp
);

-- 创建借阅记录表
create table if not exists borrow_records (
  id serial primary key,
  book_id integer references books(id) on delete cascade,
  user_phone varchar(20) not null,
  borrow_date timestamp default current_timestamp,
  return_date timestamp,
  status varchar(20) default 'borrowed' check (status in ('borrowed', 'returned')),
  created_at timestamp default current_timestamp
);

-- 创建索引
CREATE INDEX idx_books_title ON books(title);
CREATE INDEX idx_books_author ON books(author);
CREATE INDEX idx_books_code ON books(code);
CREATE INDEX idx_books_category ON books(category_id);
CREATE INDEX idx_books_status ON books(status);
CREATE INDEX idx_categories_name ON categories(name);
CREATE INDEX idx_borrow_records_book ON borrow_records(book_id);
CREATE INDEX idx_borrow_records_phone ON borrow_records(user_phone);
CREATE INDEX idx_borrow_records_status ON borrow_records(status);

-- 插入初始分类数据
INSERT INTO categories (name, description) VALUES
('文学', '小说、诗歌、散文等文学作品'),
('科技', '计算机、互联网、人工智能等科技类图书'),
('历史', '历史、传记、文化等人文社科类图书'),
('教育', '教材、教育理论、学习方法等教育类图书'),
('艺术', '绘画、音乐、摄影等艺术类图书'),
('经济', '经济学、金融、管理等商业类图书'),
('医学', '医学、健康、养生等医学类图书'),
('儿童', '儿童读物、绘本、教育类图书');

-- 插入初始图书数据
INSERT INTO books (title, author, code, category_id, description, cover_url) VALUES
('百年孤独', '加西亚·马尔克斯', 'B001', 1, '魔幻现实主义经典作品', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=book%20cover%20with%20magical%20realism%20style&image_size=portrait_4_3'),
('人工智能简史', '尼克·博斯特罗姆', 'T001', 2, '人工智能发展历程与未来', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=technology%20book%20cover%20with%20AI%20theme&image_size=portrait_4_3'),
('史记', '司马迁', 'H001', 3, '中国古代历史经典著作', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20history%20book%20cover&image_size=portrait_4_3'),
('教育心理学', '陈琦', 'E001', 4, '教育理论与实践相结合', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=educational%20psychology%20book%20cover&image_size=portrait_4_3'),
('艺术的故事', '贡布里希', 'A001', 5, '西方艺术史经典教材', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=art%20history%20book%20cover&image_size=portrait_4_3'),
('经济学原理', '曼昆', 'EC001', 6, '经济学入门经典教材', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=economics%20textbook%20cover&image_size=portrait_4_3'),
('黄帝内经', '黄帝', 'M001', 7, '中医经典理论著作', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20medicine%20book%20cover&image_size=portrait_4_3'),
('小王子', '安托万·德·圣埃克苏佩里', 'C001', 8, '经典儿童文学作品', 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=children%20book%20cover%20with%20prince%20theme&image_size=portrait_4_3');