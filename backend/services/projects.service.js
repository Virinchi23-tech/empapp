import { db } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const getAllProjects = async () => {
    const result = await db.execute('SELECT * FROM projects ORDER BY createdAt DESC');
    return result.rows;
};

export const createProject = async (data) => {
    const { name, description, status, deadline } = data;
    const id = uuidv4();
    await db.execute({
        sql: 'INSERT INTO projects (id, name, description, status, deadline) VALUES (?, ?, ?, ?, ?)',
        args: [id, name, description, status || 'Pending', deadline]
    });
    return { id, name, description, status, deadline };
};

export const updateProject = async (id, data) => {
    const { name, description, status, deadline } = data;
    await db.execute({
        sql: 'UPDATE projects SET name = ?, description = ?, status = ?, deadline = ? WHERE id = ?',
        args: [name, description, status, deadline, id]
    });
    return { id, name, status };
};

export const deleteProject = async (id) => {
    await db.execute({ sql: 'DELETE FROM projects WHERE id = ?', args: [id] });
    return { id };
};

export const assignEmployee = async (projectId, employeeId) => {
    await db.execute({
        sql: 'INSERT INTO project_assignments (projectId, employeeId) VALUES (?, ?)',
        args: [projectId, employeeId]
    });
    return { projectId, employeeId };
};

export const getProjectEmployees = async (projectId) => {
    const result = await db.execute({
        sql: `
            SELECT users.id, users.name, users.email
            FROM project_assignments
            JOIN users ON project_assignments.employeeId = users.id
            WHERE project_assignments.projectId = ?
        `,
        args: [projectId]
    });
    return result.rows;
};
