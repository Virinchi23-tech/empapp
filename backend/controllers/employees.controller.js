import * as employeesService from '../services/employees.service.js';
import asyncHandler from 'express-async-handler';

export const getAllEmployees = asyncHandler(async (req, res) => {
  const employees = await employeesService.getAllEmployees();
  res.json(employees);
});

export const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await employeesService.getEmployeeById(req.params.id);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }
  res.json(employee);
});

export const createEmployee = asyncHandler(async (req, res) => {
  const employee = await employeesService.createEmployee(req.body);
  res.status(201).json(employee);
});

export const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await employeesService.updateEmployee(req.params.id, req.body);
  res.json(employee);
});

export const deleteEmployee = asyncHandler(async (req, res) => {
  await employeesService.deleteEmployee(req.params.id);
  res.json({ message: 'Employee removed' });
});
