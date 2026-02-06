const db = require('../data/db');

// GET all students
exports.getStudents = (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching students:', err.message);
            return res.status(500).json({ error: 'Internal Server ERR' });
        }
        res.json(results);
    });
};

// POST add student (only column name changed)
exports.addStudent = (req, res) => {
    const { id, name, age, department } = req.body;

    const query = "INSERT INTO students(id, name, age, department) VALUES(?, ?, ?, ?)";

    db.query(query, [id, name, age, department], (err, results) => {
        if (err) {
            console.error('Error adding student:', err.message);
            return res.status(500).json({ error: 'Internal Server Error' });
        }

        res.status(201).json({
            message: "Student added successfully",
            id: results.insertId
        });
    });
};

exports.updateStudent = (req, res) => {
    const { id, name, age, department } = req.body;

    const query = "UPDATE students SET name=?, age=?, department=? WHERE id=?";

    db.query(query, [name, age, department, id], (err, result) => {
        if (err) {
            console.error("Error updating student:", err.message);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully" });
    });
};

exports.deleteStudent = (req, res) => {
    const id = req.params.id;

    const query = "DELETE FROM students WHERE id=?";

    db.query(query, [id], (err, result) => {
        if (err) {
            console.error("Error deleting student:", err.message);
            return res.status(500).json({ error: "Internal Server Error" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully" });
    });
};

