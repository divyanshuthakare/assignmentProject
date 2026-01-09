// Register all route modules
module.exports = (app) => {
  // Franchise routes
  app.use('/franchise', require('../routes/franchise.routes'));

  // Institute routes
  app.use('/institute', require('../routes/institute.routes'));

  // Course routes
  app.use('/course', require('../routes/course.routes'));

  // Subject routes
  app.use('/subject', require('../routes/subject.routes'));

  // Student routes
  app.use('/student', require('../routes/student.routes'));

  // Student-Subject routes
  app.use('/student-subject', require('../routes/studentSubject.routes'));
};
