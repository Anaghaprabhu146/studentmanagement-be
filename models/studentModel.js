const mongoose = require("mongoose");

const studentSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  phone: {
    type: Number,
    required: true,
    unique: true
  },

  course: {
    type: String,
    required: true,
  },
});

const studentModel=mongoose.mongoose.model('student',studentSchema)

module.exports=studentModel
