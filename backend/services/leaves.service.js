import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const requestLeave = async (userId, data) => {
    const { fromDate, toDate, reason } = data;
    const id = uuidv4();
    await db.execute({
        sql: 'INSERT INTO leaves (id, employeeId, fromDate, toDate, reason) VALUES (?, ?, ?, ?, ?)',
        args: [id, userId, fromDate, toDate, reason]
    });
    return { id, status: 'Pending' };
};

export const getEmployeeLeaves = async (userId) => {
    const result = await db.execute({
        sql: 'SELECT * FROM leaves WHERE employeeId = ? ORDER BY createdAt DESC',
        args: [userId]
    });
    return result.rows;
};

export const getAllLeaves = async () => {
    const result = await db.execute(`
        SELECT leaves.*, users.name as employeeName
        FROM leaves
        JOIN users ON leaves.employeeId = users.id
        ORDER BY leaves.createdAt DESC
    `);
    return result.rows;
};

export const updateLeaveStatus = async (id, status) => {
    await db.execute({
        sql: 'UPDATE leaves SET status = ? WHERE id = ?',
        args: [status, id]
    });
    return { id, status };
};
