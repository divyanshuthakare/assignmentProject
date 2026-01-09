// Import database pool
const pool = require('../config/db');

// Insert new student
exports.create = (data) =>
  pool.query(
    `INSERT INTO student
     (name,parent_name,franchise_id,institute_id,course_id,class,section)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [
      data.name,
      data.parent_name,
      data.franchise_id,
      data.institute_id,
      data.course_id,
      data.class,
      data.section,
    ]
  );

// Fetch all students
exports.findAll = () =>
  pool.query('SELECT * FROM student ORDER BY id');

// Fetch student by ID
exports.findById = (id) =>
  pool.query('SELECT * FROM student WHERE id=$1', [id]);

// Update student by ID
exports.update = (id, data) =>
  pool.query(
    `UPDATE student SET
     name=$1,parent_name=$2,franchise_id=$3,institute_id=$4,
     course_id=$5,class=$6,section=$7
     WHERE id=$8 RETURNING *`,
    [
      data.name,
      data.parent_name,
      data.franchise_id,
      data.institute_id,
      data.course_id,
      data.class,
      data.section,
      id,
    ]
  );

// Delete student by ID
exports.remove = (id) =>
  pool.query('DELETE FROM student WHERE id=$1', [id]);
