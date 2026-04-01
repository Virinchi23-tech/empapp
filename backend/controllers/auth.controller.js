import * as authService from '../services/auth.service.js';
import asyncHandler from 'express-async-handler';

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.login(email, password);
  res.json(user);
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, employeeId } = req.body;
  const user = await authService.register({ name, email, password, role, employeeId });
  res.status(201).json(user);
});
