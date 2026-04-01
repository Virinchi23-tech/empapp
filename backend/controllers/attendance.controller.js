import * as attendanceService from '../services/attendance.service.js';
import asyncHandler from 'express-async-handler';

export const checkIn = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const result = await attendanceService.checkIn(userId);
    res.json(result);
});

export const checkOut = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const result = await attendanceService.checkOut(userId);
    res.json(result);
});

export const getAllAttendance = asyncHandler(async (req, res) => {
    const attendance = await attendanceService.getAllAttendance();
    res.json(attendance);
});
