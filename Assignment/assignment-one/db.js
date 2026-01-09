// Import Express 
const express = require('express');

// Import PostgreSQL connection pool
const { Pool } = require('pg');

// Create Express app
const app = express();


app.use(express.json());

// Create PostgreSQL connection pool
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: 'Deva@123',
    port: 5432,
});

// Get all students
app.get('/api/studentsdata', async (req, res) => {
    try {
        // Fetch all student records
        const result = await pool.query('SELECT * FROM studentsdata');
        res.json(result.rows);
    } catch (error) {
        // Handle database error
        res.status(500).send('Error fetching studentsdata');
    }
});

// Get student by ID
app.get('/api/studentsdata/:id', async (req, res) => {
    try {
        // Read id from URL
        const id = req.params.id;

        // Fetch student by id
        const result = await pool.query(
            'SELECT * FROM studentsdata WHERE id = $1',
            [id]
        );

        // If no record found
        if (result.rows.length === 0) {
            res.status(404).send('Student not found');
        } else {
            res.json(result.rows[0]);
        }
    } catch (error) {
        // Handle error
        res.status(500).send('Error fetching student');
    }
});

// Add new student
app.post('/api/studentsdata', async (req, res) => {
    try {
        // Extract data from request body
        const {
            admission_no,
            first_name,
            last_name,
            gender,
            date_of_birth,
            class: student_class,
            section,
            email,
            phone,
            address
        } = req.body;

        // Insert student record
        const result = await pool.query(
            `INSERT INTO studentsdata
            (admission_no, first_name, last_name, gender, date_of_birth,
             class, section, email, phone, address)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
             RETURNING *`,
            [
                admission_no,
                first_name,
                last_name,
                gender,
                date_of_birth,
                student_class,
                section,
                email,
                phone,
                address
            ]
        );

        // Return inserted record
        res.status(201).json(result.rows[0]);
    } catch (error) {
        // Handle error
        res.status(500).send('Error adding student');
    }
});

// Update student by ID
app.put('/api/studentsdata/:id', async (req, res) => {
    try {
        // Read id from URL
        const id = req.params.id;

        // Extract update fields
        const {
            first_name,
            last_name,
            class: student_class,
            section,
            phone,
            address
        } = req.body;

        // Update student record
        const result = await pool.query(
            `UPDATE studentsdata
             SET first_name=$1,
                 last_name=$2,
                 class=$3,
                 section=$4,
                 phone=$5,
                 address=$6
             WHERE id=$7
             RETURNING *`,
            [
                first_name,
                last_name,
                student_class,
                section,
                phone,
                address,
                id
            ]
        );

        // If student not found
        if (result.rows.length === 0) {
            return res.status(404).send('Student not found');
        }

        // Return updated record
        res.json(result.rows[0]);
    } catch (err) {
        // Handle error
        res.status(500).send('Error updating student');
    }
});

// Delete student by ID
app.delete('/api/studentsdata/:id', async (req, res) => {
    try {
        // Read id from URL
        const id = req.params.id;

        // Delete student record
        await pool.query(
            'DELETE FROM studentsdata WHERE id = $1',
            [id]
        );

        // Send success message
        res.send({ message: 'Student deleted successfully' });
    } catch (err) {
        // Handle error
        res.status(500).send('Error deleting student');
    }
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
