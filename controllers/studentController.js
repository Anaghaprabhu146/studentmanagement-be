const studentModel = require("../models/studentModel");

// add student
exports.createStudent = async (req, res) => {
  try {

    let { name, email, phone, course } = req.body;

    // check empty fields
    if (!name || !email || !phone || !course) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    // check duplicate email or phone
    const existingStudent = await studentModel.findOne({
      $or: [{ email: email }, { phone: phone }]
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student with this email or phone already exists"
      });
    }

    // create student
    let newStudent = new studentModel({
      name,
      email,
      phone,
      course
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student added successfully",
      newStudent
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Something went wrong while creating student"
    });
  }
};

// allStudent

exports.getAllStudents = async (req, res) => {
  try {
    let allStudents = await studentModel.find();
    res.status(200).json(allStudents);
  } catch (error) {
    res.status(500).json({ message: "something went wrong while getting student" });
  }
};

// update

exports.editStudent = async (req, res) => {
  try {
    let { id } = req.params;

    let { name, email, phone, course } = req.body;

    let updateStudents = await studentModel.findByIdAndUpdate(
      {
        _id: id,
      },
      {
        name,
        email,
        phone,
        course,
      },
      { new: true },
    );
    res.status(200).json(updateStudents);
  } catch (error) {
    res.status(500).json({ message: "somethimg went wrong in server" });
  }
};


// delete

exports.deleteStudent = async (req,res)=>{
    try {

        let {id}=req.params
        let deleteStudent=await studentModel.findByIdAndDelete({ _id: id });
    res.status(200).json({ message: "succesfully deleted", deleteStudent });
        
    } catch (error) {
        res.status(500).json({ message: "somethimg went wrong in server" });
    }
}


