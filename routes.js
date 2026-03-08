const express = require("express");
const { createStudent, getAllStudents, editStudent, deleteStudent } = require("./controllers/studentController");

const router = express.Router();


// create student
router.post('/student',createStudent)
router.get('/getAllStudents',getAllStudents)
router.put("/:id/editStudent",editStudent)
router.delete("/:id/deleteStudent",deleteStudent)

module.exports = router;