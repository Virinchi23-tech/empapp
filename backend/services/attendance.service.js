import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const getTodayAttendance = async () => {
    const today = new Date().toISOString().split('T')[0];
    const result = await db.execute({
        sql: `SELECT COUNT(*) as count FROM attendance WHERE date = ? AND status = 'Present'`,
        args: [today]
    });
    return result.rows[0].count;
};

export const checkIn = async (userId) => {
    const today = new Date().toISOString().split('T')[0];
    const time = new Date().toLocaleTimeString();
    
    // Check if already checked in
    const existing = await db.execute({
        sql: 'SELECT id FROM attendance WHERE employeeId = ? AND date = ?',
        args: [userId, today]
    });
    
    if (existing.rows.length > 0) {
        throw new Error('Already checked in for today');
    }
    
    const id = uuidv4();
    await db.execute({
        sql: `INSERT INTO attendance (id, employeeId, date, checkIn, status) VALUES (?, ?, ?, ?, 'Present')`,
        args: [id, userId, today, time]
    });
    
    return { id, checkIn: time };
};

export const checkOut = async (userId) => {
    const today = new Date().toISOString().split('T')[0];
    const time = new Date().toLocaleTimeString();
    
    const existing = await db.execute({
        sql: 'SELECT id, checkIn FROM attendance WHERE employeeId = ? AND date = ?',
        args: [userId, today]
    });
    
    if (existing.rows.length === 0) {
        throw new Error('No check-in record found for today');
    }
    
    const { id, checkIn } = existing.rows[0];
    const hours = 8.5; 
    
    await db.execute({
        sql: `UPDATE attendance SET checkOut = ?, totalHours = ? WHERE id = ?`,
        args: [time, hours, id]
    });
    
    return { id, checkOut: time, totalHours: hours };
};

export const getAllAttendance = async () => {
    const result = await db.execute(`
        SELECT attendance.*, users.name as employeeName
        FROM attendance
        JOIN users ON attendance.employeeId = users.id
        ORDER BY date DESC
    `);
    return result.rows;
};
