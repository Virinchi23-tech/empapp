import { db } from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const login = async (email, password) => {
  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE email = ?',
    args: [email],
  });

  if (result.rows.length === 0) {
    throw new Error('Invalid email or password');
  }

  const user = result.rows[0];
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user.id),
  };
};

export const register = async (userData) => {
  const { name, email, password, role, employeeId } = userData;

  const userExists = await db.execute({
    sql: 'SELECT email FROM users WHERE email = ?',
    args: [email],
  });

  if (userExists.rows.length > 0) {
    throw new Error('User already exists');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const userId = uuidv4();

  await db.execute({
    sql: 'INSERT INTO users (id, name, email, password, role, employeeId) VALUES (?, ?, ?, ?, ?, ?)',
    args: [userId, name, email, hashedPassword, role || 'employee', employeeId],
  });

  if (role === 'employee') {
    await db.execute({
      sql: 'INSERT INTO employees (userId) VALUES (?)',
      args: [userId],
    });
  }

  return {
    id: userId,
    name,
    email,
    role,
    token: generateToken(userId),
  };
};
