// Import database pool
const pool = require('../config/db');

// Insert new role
exports.create = (role_name) =>
  pool.query(
    'INSERT INTO roles (role_name) VALUES ($1) RETURNING *',
    [role_name]
  );

// Fetch all roles
exports.findAll = () =>
  pool.query('SELECT * FROM roles ORDER BY role_id');

// Fetch role by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM roles WHERE role_id = $1', [id]);

// Update role by ID
exports.update = (id, role_name) =>
  pool.query(
    'UPDATE roles SET role_name = $1 WHERE role_id = $2 RETURNING *',
    [role_name, id]
  );

// Delete role by ID
exports.remove = (id) =>
  pool.query('DELETE FROM roles WHERE role_id = $1', [id]);
