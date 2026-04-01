import * as leavesService from '../services/leaves.service.js';
import asyncHandler from 'express-async-handler';

export const requestLeave = asyncHandler(async (req, res) => {
    const result = await leavesService.requestLeave(req.user.id, req.body);
    res.json(result);
});

export const getMyLeaves = asyncHandler(async (req, res) => {
    const result = await leavesService.getEmployeeLeaves(req.user.id);
    res.json(result);
});

export const getAllLeaves = asyncHandler(async (req, res) => {
    const result = await leavesService.getAllLeaves();
    res.json(result);
});

export const updateLeaveStatus = asyncHandler(async (req, res) => {
    const { id, status } = req.body;
    const result = await leavesService.updateLeaveStatus(id, status);
    res.json(result);
});
