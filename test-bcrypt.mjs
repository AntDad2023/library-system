import bcrypt from 'bcryptjs';

const password = 'admin';
const saltRounds = 10;

// 生成新的哈希
const hash = await bcrypt.hash(password, saltRounds);
console.log('New hash:', hash);

// 验证旧的哈希
const oldHash = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
const isValid = await bcrypt.compare(password, oldHash);
console.log('Old hash valid:', isValid);

// 验证新的哈希
const isNewValid = await bcrypt.compare(password, hash);
console.log('New hash valid:', isNewValid);