// Import Express 
const express = require('express');

// Import route manager
const routeManager = require('./src/routeManager');

// Create Express app
const app = express();

// Middleware to parse JSON request body
app.use(express.json());

// Register all application routes
routeManager(app);

// server port
const PORT = 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
