const express = require('express');
const router = express.Router();

const studentController = require('../controller/studentcontroller');
const logger = require('../middleware/middleware'); // middleware function

router.get('/', logger, studentController.getStudents);
router.post('/add', logger, studentController.addStudent);
router.put('/update', logger, studentController.updateStudent); // ✅ PUT route
router.delete('/:id', logger, studentController.deleteStudent);


module.exports = router;
