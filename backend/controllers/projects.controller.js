import * as projectsService from '../services/projects.service.js';
import asyncHandler from 'express-async-handler';

export const getAllProjects = asyncHandler(async (req, res) => {
    const projects = await projectsService.getAllProjects();
    res.json(projects);
});

export const createProject = asyncHandler(async (req, res) => {
    const result = await projectsService.createProject(req.body);
    res.json(result);
});

export const updateProject = asyncHandler(async (req, res) => {
    const result = await projectsService.updateProject(req.params.id, req.body);
    res.json(result);
});

export const deleteProject = asyncHandler(async (req, res) => {
    const result = await projectsService.deleteProject(req.params.id);
    res.json(result);
});

export const assignEmployee = asyncHandler(async (req, res) => {
    const { projectId, employeeId } = req.body;
    const result = await projectsService.assignEmployee(projectId, employeeId);
    res.json(result);
});

export const getProjectEmployees = asyncHandler(async (req, res) => {
    const result = await projectsService.getProjectEmployees(req.params.id);
    res.json(result);
});
