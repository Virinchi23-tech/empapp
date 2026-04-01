import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getAllSalaries = async () => {
    const result = await db.execute(`
        SELECT salaries.*, users.name as employeeName, users.employeeId
        FROM salaries
        JOIN users ON salaries.employeeId = users.id
        ORDER BY paidAt DESC
    `);
    return result.rows;
};

export const getMySalary = async (userId) => {
    const result = await db.execute({
        sql: 'SELECT * FROM salaries WHERE employeeId = ? ORDER BY paidAt DESC',
        args: [userId]
    });
    return result.rows;
};

export const generatePayroll = async (data) => {
    const { employeeId, month, baseSalary, bonus, deductions } = data;
    const netSalary = parseFloat(baseSalary) + parseFloat(bonus || 0) - parseFloat(deductions || 0);
    const id = uuidv4();
    
    await db.execute({
        sql: 'INSERT INTO salaries (id, employeeId, month, baseSalary, bonus, deductions, netSalary) VALUES (?, ?, ?, ?, ?, ?, ?)',
        args: [id, employeeId, month, baseSalary, bonus, deductions, netSalary]
    });
    
    return { id, netSalary };
};

export const generatePayslipPDF = async (salaryId) => {
    const result = await db.execute({
        sql: `SELECT salaries.*, users.name as employeeName, users.employeeId as empLabel
              FROM salaries 
              JOIN users ON salaries.employeeId = users.id 
              WHERE salaries.id = ?`,
        args: [salaryId]
    });
    
    if (result.rows.length === 0) throw new Error('Salary record not found');
    const salary = result.rows[0];
    
    const doc = new PDFDocument();
    const filename = `Payslip_${salary.id}.pdf`;
    const filePath = path.join(__dirname, `../../tmp/${filename}`);
    
    if (!fs.existsSync(path.dirname(filePath))) {
        fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }
    
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);
    
    doc.fontSize(25).text('Work@CGS Payslip', 100, 80);
    doc.fontSize(12).text(`Employee Name: ${salary.employeeName}`, 100, 150);
    doc.text(`Employee ID: ${salary.empLabel}`, 100, 170);
    doc.text(`Month: ${salary.month}`, 100, 190);
    doc.text(`--------------------------------------------------`, 100, 210);
    doc.text(`Base Salary: $${salary.baseSalary}`, 100, 230);
    doc.text(`Bonus: $${salary.bonus}`, 100, 250);
    doc.text(`Deductions: $${salary.deductions}`, 100, 270);
    doc.text(`--------------------------------------------------`, 100, 290);
    doc.fontSize(16).text(`Net Salary: $${salary.netSalary}`, 100, 310);
    
    doc.end();
    
    return new Promise((resolve) => {
        stream.on('finish', () => resolve(filePath));
    });
};
