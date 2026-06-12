const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  password:{
    type:String
  },

  googleId:{
    type:String,
    unique:true,
    sparse:true
  },

  authProvider:{
    type:String,
    enum:["local","google"],
    default:"local"
  },

  role:{
    type:String,
    enum:["admin","trainer","student"],
    default:"student"
  },

  status:{
    type:String,
    enum:["active","blocked"],
    default:"active"
  }

},{timestamps:true});

module.exports = mongoose.model("User",userSchema);