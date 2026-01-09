// Import Express 
const express = require('express');

// Create Express app
const app = express();

// Middleware to parse JSON request body
app.use(express.json());

// Role routes
app.use('/api/roles', require('./src/routes/roles'));

// Student routes
app.use('/api/students', require('./src/routes/students'));

// Teacher routes
app.use('/api/teachers', require('./src/routes/teachers'));

// Staff routes
app.use('/api/staff', require('./src/routes/staff'));

// Student attendance routes
app.use('/api/student-attendance', require('./src/routes/studentAttendance'));

// Teacher attendance routes
app.use('/api/teacher-attendance', require('./src/routes/teacherAttendance'));

// Staff attendance routes
app.use('/api/staff-attendance', require('./src/routes/staffAttendance'));

// Define server port
const PORT = 3000;

// Start server
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
