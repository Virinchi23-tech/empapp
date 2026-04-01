import * as statsService from '../services/stats.service.js';
import asyncHandler from 'express-async-handler';

export const getDashboardStats = asyncHandler(async (req, res) => {
    const stats = await statsService.getDashboardStats();
    res.json(stats);
});
