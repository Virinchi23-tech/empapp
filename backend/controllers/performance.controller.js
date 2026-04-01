import * as performanceService from '../services/performance.service.js';
import asyncHandler from 'express-async-handler';

export const calculatePerformance = asyncHandler(async (req, res) => {
    const { employeeId } = req.body;
    const result = await performanceService.calculatePerformance(employeeId);
    res.json(result);
});

export const getMyPerformance = asyncHandler(async (req, res) => {
    const result = await performanceService.getPerformance(req.user.id);
    res.json(result);
});

export const getAllPerformance = asyncHandler(async (req, res) => {
    const result = await performanceService.getAllPerformance();
    res.json(result);
});
