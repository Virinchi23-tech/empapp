import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import getPort from 'get-port';
import { initializeDB } from './config/db.js';

// Route Imports
import authRoutes from './routes/auth.routes.js';
import employeesRoutes from './routes/employees.routes.js';
import attendanceRoutes from './routes/attendance.routes.js';
import statsRoutes from './routes/stats.routes.js';
import projectsRoutes from './routes/projects.routes.js';
import leavesRoutes from './routes/leaves.routes.js';
import payrollRoutes from './routes/payroll.routes.js';
import meetingsRoutes from './routes/meetings.routes.js';
import performanceRoutes from './routes/performance.routes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Ensure Database is connected BEFORE server starts listening
await initializeDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/employees', employeesRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/leaves', leavesRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/meetings', meetingsRoutes);
app.use('/api/performance', performanceRoutes);

app.get('/', (req, res) => {
  res.send('Work@CGS API is running');
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  socket.on('join_dashboard', () => socket.join('dashboard'));
  socket.on('disconnect', () => console.log('User disconnected:', socket.id));
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {},
  });
});

// SAFE PORT HANDLING: Find available port starting from 5001
const desiredPort = parseInt(process.env.PORT || '5001', 10);
const port = await getPort({ port: desiredPort });

server.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
  if (port !== desiredPort) {
    console.warn(`⚠️ Warning: Port ${desiredPort} was busy, using ${port} instead.`);
  }
});
