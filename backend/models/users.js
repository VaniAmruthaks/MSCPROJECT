const mongoose=require('mongoose');

//define user schema

const userSchema=new mongoose.Schema({

    name:{
        required:true,
        type:String,
        trim:true
    },
    uni_email:{
        required:true,
        type:String,
        lowercase:true,
        unique:true //no duplicate
    },
    uni_id:{
        required:true,
        type:String,
        unique:true
    },
    password:{
       required:true,
       type:String
    },
    role:{
       type:String,
       enum:["student","faculty","admin"]
    },
    department:{
        type:String   //only for student$faculty
    },
    yearOfstudy:{
        type:String,   //only for student
        enum:["1st year","2nd year","3rd year","4th year"],
        required: function() {
      return this.role === 'student'; // Conditionally required for students
    }
    },
    designation:{
        type:String,  //only for faculty
         required: function() {
      return this.role === 'faculty'; // Conditionally required for faculty
    }
    }

},{timestamps:true})

module.exports=mongoose.model("User",userSchema)
