import bcrypt from 'bcryptjs';

// 生成admin密码的哈希值
const password = 'admin';
const hash = bcrypt.hashSync(password, 10);

console.log('Plain password:', password);
console.log('Hashed password:', hash);
console.log('Verification:', bcrypt.compareSync(password, hash));