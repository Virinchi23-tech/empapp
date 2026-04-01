import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const calculatePerformance = async (employeeId) => {
    const attendanceResult = await db.execute({
        sql: 'SELECT COUNT(*) as count FROM attendance WHERE employeeId = ?',
        args: [employeeId]
    });
    
    const projectsResult = await db.execute({
        sql: 'SELECT COUNT(*) as count FROM project_assignments WHERE employeeId = ?',
        args: [employeeId]
    });
    
    const leavesResult = await db.execute({
        sql: `SELECT COUNT(*) as count FROM leaves WHERE employeeId = ? AND status = 'Approved'`,
        args: [employeeId]
    });
    
    const attendanceCount = attendanceResult.rows[0].count;
    const projectsCount = projectsResult.rows[0].count;
    const leavesCount = leavesResult.rows[0].count;
    
    let score = (attendanceCount * 0.5) + (projectsCount * 2) - (leavesCount * 1);
    score = Math.max(0, Math.min(10, score));
    
    const id = uuidv4();
    const date = new Date().toISOString().split('T')[0];
    const remarks = `Auto-calculated: Att(${attendanceCount}) Proj(${projectsCount}) Leave(${leavesCount})`;
    
    await db.execute({
        sql: 'INSERT INTO performance (id, employeeId, score, remarks, date) VALUES (?, ?, ?, ?, ?)',
        args: [id, employeeId, score, remarks, date]
    });
    
    return { id, employeeId, score, remarks, date };
};

export const getPerformance = async (employeeId) => {
    const result = await db.execute({
        sql: 'SELECT * FROM performance WHERE employeeId = ? ORDER BY date DESC',
        args: [employeeId]
    });
    return result.rows;
};

export const getAllPerformance = async () => {
    const result = await db.execute(`
        SELECT performance.*, users.name as employeeName
        FROM performance
        JOIN users ON performance.employeeId = users.id
        ORDER BY date DESC
    `);
    return result.rows;
};
