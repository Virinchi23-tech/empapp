-- Work@CGS Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'employee', -- 'admin', 'manager', 'hr', 'employee'
  employeeId TEXT UNIQUE,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Employee details table
CREATE TABLE IF NOT EXISTS employees (
  userId TEXT PRIMARY KEY,
  age INTEGER,
  gender TEXT,
  phone TEXT,
  role_title TEXT, -- e.g. 'Senior Dev', 'HR Specialist'
  salary DECIMAL(10, 2),
  joiningDate TEXT,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'Pending', -- 'Pending', 'In Progress', 'Completed'
  deadline TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Project assignments (Many-to-Many)
CREATE TABLE IF NOT EXISTS project_assignments (
  projectId TEXT,
  employeeId TEXT,
  PRIMARY KEY (projectId, employeeId),
  FOREIGN KEY (projectId) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id TEXT PRIMARY KEY,
  employeeId TEXT,
  date TEXT NOT NULL,
  checkIn TEXT,
  checkOut TEXT,
  totalHours DECIMAL(5, 2) DEFAULT 0,
  status TEXT DEFAULT 'Present', -- 'Present', 'Late', 'Absent'
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Breaks table
CREATE TABLE IF NOT EXISTS breaks (
  id TEXT PRIMARY KEY,
  attendanceId TEXT,
  startTime TEXT,
  endTime TEXT,
  FOREIGN KEY (attendanceId) REFERENCES attendance(id) ON DELETE CASCADE
);

-- Leaves table
CREATE TABLE IF NOT EXISTS leaves (
  id TEXT PRIMARY KEY,
  employeeId TEXT,
  fromDate TEXT,
  toDate TEXT,
  reason TEXT,
  status TEXT DEFAULT 'Pending', -- 'Pending', 'Approved', 'Rejected'
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Salaries/Payroll table
CREATE TABLE IF NOT EXISTS salaries (
  id TEXT PRIMARY KEY,
  employeeId TEXT,
  month TEXT, -- e.g. 'April 2026'
  baseSalary DECIMAL(10, 2),
  bonus DECIMAL(10, 2) DEFAULT 0,
  deductions DECIMAL(10, 2) DEFAULT 0,
  netSalary DECIMAL(10, 2),
  status TEXT DEFAULT 'Paid', -- 'Pending', 'Paid'
  paidAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Performance table
CREATE TABLE IF NOT EXISTS performance (
  id TEXT PRIMARY KEY,
  employeeId TEXT,
  score INTEGER DEFAULT 0, -- 1 to 10
  remarks TEXT,
  date TEXT,
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);

-- Meetings table
CREATE TABLE IF NOT EXISTS meetings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  link TEXT,
  scheduledAt TEXT,
  duration INTEGER, -- in minutes
  status TEXT DEFAULT 'Scheduled', -- 'Scheduled', 'Started', 'Finished'
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Meeting participants
CREATE TABLE IF NOT EXISTS meeting_participants (
  meetingId TEXT,
  employeeId TEXT,
  PRIMARY KEY (meetingId, employeeId),
  FOREIGN KEY (meetingId) REFERENCES meetings(id) ON DELETE CASCADE,
  FOREIGN KEY (employeeId) REFERENCES users(id) ON DELETE CASCADE
);
