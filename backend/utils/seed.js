import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../config/db.js';

export async function seedAdmin() {
  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE role = ?',
    args: ['admin'],
  });

  if (result.rows.length === 0) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    const adminId = uuidv4();

    await db.execute({
      sql: 'INSERT INTO users (id, name, email, password, role, employeeId) VALUES (?, ?, ?, ?, ?, ?)',
      args: [adminId, 'Admin User', 'admin@cgs.com', hashedPassword, 'admin', 'EMP001'],
    });

    console.log('Seed: Admin user created (email: admin@cgs.com, password: admin123)');
  }
}
