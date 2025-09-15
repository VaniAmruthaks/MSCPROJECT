const User=require('../models/users')
const bcrypt=require('bcryptjs')

const registerUser =async(req,res)=>{
  try{
     
    
     console.log("Incoming data:", req.body);
    const{name,uni_email,uni_id,password,role,department,designation,yearOfstudy}=req.body
    
    //check if user exist
    const existingUser=await User.findOne({uni_email})
    if(existingUser){
        return res.status(400).json({message:'user already exists'})
    }

    //role based validation
    if(role==="student"){
      if(!department || !yearOfstudy){
       return res.status(400).json({message:"Department and Year of study are required for students"})
      }
    }
     
    if(role==="faculty"){
      if(!department || !designation){
        return res.status(400).json({message:"Department and Designation are required for faculty"})
      }
    }
    
    //if(admin){
      //no other fields
    //}

    //hash password
    const salt=await bcrypt.genSalt(10)
    const hashedPassword=await bcrypt.hash(password,salt)

    //create new user
   
    let userData={
      name,
      uni_email,
      uni_id,
      password:hashedPassword,
      role,
      department:department
       
    }
     if(role ==="student"){
      userData.yearOfstudy=yearOfstudy
     }else if(role==="faculty"){
      userData.designation=designation
     }
      console.log("Creating user:",userData );
    const user=new User(userData)

    await user.save()
    res.status(201).json({message:'User registered successfully'})
  }catch(error){
    console.error("Registration Error (full):", JSON.stringify(error, null, 2));
    res.status(500).json({message:'User registration failed',error:error.message})
  }
}

module.exports={registerUser}