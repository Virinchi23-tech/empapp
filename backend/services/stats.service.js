import { db } from '../config/db.js';

export const getDashboardStats = async () => {
    const totalEmployeesResult = await db.execute(`SELECT COUNT(*) as count FROM users WHERE role != 'admin'`);
    const activeProjectsResult = await db.execute(`SELECT COUNT(*) as count FROM projects WHERE status = 'In Progress'`);
    
    const today = new Date().toISOString().split('T')[0];
    const presentResult = await db.execute({
        sql: `SELECT COUNT(*) as count FROM attendance WHERE date = ? AND status = 'Present'`,
        args: [today]
    });
    
    const leaveResult = await db.execute({
        sql: `SELECT COUNT(*) as count FROM leaves WHERE ? BETWEEN fromDate AND toDate AND status = 'Approved'`,
        args: [today]
    });
    
    const payrollResult = await db.execute(`SELECT SUM(netSalary) as total FROM salaries`);
    
    return {
        totalEmployees: totalEmployeesResult.rows[0].count,
        activeProjects: activeProjectsResult.rows[0].count,
        presentCount: presentResult.rows[0].count,
        onLeaveCount: leaveResult.rows[0].count,
        absentCount: totalEmployeesResult.rows[0].count - presentResult.rows[0].count - leaveResult.rows[0].count,
        monthlyPayroll: payrollResult.rows[0].total || 0
    };
};
