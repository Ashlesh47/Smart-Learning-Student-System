const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title:{
    type:String,
    required:true
  },

  description:{
    type:String
  },

  link:{
    type:String
  },

  mediaType:{
    type:String,
    enum:["link","upload"],
    default:"link"
  },

  videoFile:{
    type:String
  },

  trainer:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },

  students:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  }]
});

module.exports = mongoose.model("Course",courseSchema);