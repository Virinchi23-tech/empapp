import * as meetingsService from '../services/meetings.service.js';
import asyncHandler from 'express-async-handler';

export const scheduleMeeting = asyncHandler(async (req, res) => {
    const result = await meetingsService.scheduleMeeting(req.body);
    res.json(result);
});

export const getMyMeetings = asyncHandler(async (req, res) => {
    const result = await meetingsService.getMyMeetings(req.user.id);
    res.json(result);
});

export const getAllMeetings = asyncHandler(async (req, res) => {
    const result = await meetingsService.getAllMeetings();
    res.json(result);
});
