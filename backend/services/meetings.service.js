import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const scheduleMeeting = async (data) => {
    const { title, scheduledAt, duration, participants } = data;
    const id = uuidv4();
    const link = `https://meet.jit.si/CGS_${id}`;
    
    await db.execute({
        sql: 'INSERT INTO meetings (id, title, link, scheduledAt, duration) VALUES (?, ?, ?, ?, ?)',
        args: [id, title, link, scheduledAt, duration]
    });
    
    if (participants && participants.length > 0) {
        for (const empId of participants) {
            await db.execute({
                sql: 'INSERT INTO meeting_participants (meetingId, employeeId) VALUES (?, ?)',
                args: [id, empId]
            });
        }
    }
    
    return { id, title, link };
};

export const getMyMeetings = async (userId) => {
    const result = await db.execute({
        sql: `
            SELECT meetings.* 
            FROM meetings
            JOIN meeting_participants ON meetings.id = meeting_participants.meetingId
            WHERE meeting_participants.employeeId = ?
            ORDER BY scheduledAt ASC
        `,
        args: [userId]
    });
    return result.rows;
};

export const getAllMeetings = async () => {
    const result = await db.execute('SELECT * FROM meetings ORDER BY scheduledAt ASC');
    return result.rows;
};
