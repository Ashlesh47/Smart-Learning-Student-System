const mongoose = require("mongoose");

const testSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  link: String,
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
  },
  trainer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  duration: {
    type: Number,
    default: 60
  },
  totalMarks: {
    type: Number,
    default: 100
  },
  dueDate: Date,
  assignedStudents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }]
}, { timestamps: true });

module.exports = mongoose.model("Test", testSchema);
