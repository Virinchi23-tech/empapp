import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

export const getAllEmployees = async () => {
  const result = await db.execute(`
    SELECT users.id, users.name, users.email, users.role, users.employeeId, 
           employees.age, employees.gender, employees.phone, employees.role_title, employees.salary, employees.joiningDate
    FROM users
    LEFT JOIN employees ON users.id = employees.userId
    WHERE users.role != 'admin'
  `);
  return result.rows;
};

export const getEmployeeById = async (id) => {
  const result = await db.execute({
    sql: `
      SELECT users.id, users.name, users.email, users.role, users.employeeId,
             employees.age, employees.gender, employees.phone, employees.role_title, employees.salary, employees.joiningDate
      FROM users
      LEFT JOIN employees ON users.id = employees.userId
      WHERE users.id = ?
    `,
    args: [id],
  });
  return result.rows[0];
};

export const createEmployee = async (data) => {
  const { name, email, password, role, employeeId, age, gender, phone, role_title, salary, joiningDate } = data;
  const userId = uuidv4();
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  await db.execute({
    sql: 'INSERT INTO users (id, name, email, password, role, employeeId) VALUES (?, ?, ?, ?, ?, ?)',
    args: [userId, name, email, hashedPassword, role || 'employee', employeeId],
  });

  await db.execute({
    sql: 'INSERT INTO employees (userId, age, gender, phone, role_title, salary, joiningDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
    args: [userId, age, gender, phone, role_title, salary, joiningDate],
  });

  return { id: userId, name, email, role, employeeId };
};

export const updateEmployee = async (id, data) => {
  const { name, email, role, employeeId, age, gender, phone, role_title, salary, joiningDate } = data;

  await db.execute({
    sql: 'UPDATE users SET name = ?, email = ?, role = ?, employeeId = ? WHERE id = ?',
    args: [name, email, role, employeeId, id],
  });

  await db.execute({
    sql: 'UPDATE employees SET age = ?, gender = ?, phone = ?, role_title = ?, salary = ?, joiningDate = ? WHERE userId = ?',
    args: [age, gender, phone, role_title, salary, joiningDate, id],
  });

  return { id, name, email, role };
};

export const deleteEmployee = async (id) => {
  await db.execute({
    sql: 'DELETE FROM users WHERE id = ?',
    args: [id],
  });
  return { id };
};
