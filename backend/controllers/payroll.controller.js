import * as payrollService from '../services/payroll.service.js';
import asyncHandler from 'express-async-handler';

export const getAllSalaries = asyncHandler(async (req, res) => {
    const result = await payrollService.getAllSalaries();
    res.json(result);
});

export const getMySalary = asyncHandler(async (req, res) => {
    const result = await payrollService.getMySalary(req.user.id);
    res.json(result);
});

export const generatePayroll = asyncHandler(async (req, res) => {
    const result = await payrollService.generatePayroll(req.body);
    res.json(result);
});

export const downloadPayslip = asyncHandler(async (req, res) => {
    const filePath = await payrollService.generatePayslipPDF(req.params.id);
    res.download(filePath);
});
