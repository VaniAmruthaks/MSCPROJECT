import React, {useState} from 'react'
import axios from 'axios'
import studentIcon from '../assets/Student.png'
import facultyIcon from '../assets/teaching.png'
import logo from '../assets/logo.png';
import cc from '../assets/cc.png'
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import {Link} from "react-router-dom";
function Register(){

    //const API=process.env.REACT_APP_API_URL || "http://localhost:3000"
    const[formData,setformData]=useState({
       name:"",
       uni_email:"",
       uni_id:"",
       password:"",
       role:"student",   //default student
       department:"",
       yearOfstudy:"",
       designation:""

    })

   //const[msg,setMsg]=useState("");
   const[msgType,setMsgType]=useState(null);
   const[loading,setLoading]=useState(false);
   //handle input change
   const handleChange=(e)=>{
      const{name,value}=e.target
      setformData((prev) => ({ ...prev, [name]: value }));
   }

   
   //handle role change
   const handleRoleChange=(role)=>{
     setformData((prev)=>({
      ...prev,role,
      yearOfstudy: role ==="student" ?prev.yearOfstudy:"",
      designation: role ==="faculty" ?prev.designation:""

     }))
   }

   //sumbit form
    const handleSumbit=async (e)=>{
    e.preventDefault()
    
    //validation
    if(formData.name.trim().length < 3){
      msgType("Name must be at aleast 3 characters")
      setMsgType("error")
      return
    }

    const uni_emailregex=/^[^\s@]+@university\.edu$/;
    if(!uni_emailregex.test(formData.uni_email)){
      msgType("Enter valid mail address")
      setMsgType("error")
      return
    }

    if(formData.password.length < 6){
      msgType("password must be contains atleast 6 characters")
      setMsgType("error")
      return
    }

    if(!formData.uni_id.trim()){
      msgType("University id Is required")
      setMsgType("error")
      return
    }
    
    
    if(formData.role==="student" && !formData.yearOfstudy){
      msgType("Year of study Is required")
      setMsgType("error")
      return
    }

    
    if(formData.role==="faculty" && !formData.designation.trim()){
      msgType("Designation Is required")
      setMsgType("error")
      return
    }


      setLoading(true)
      try{
        const res=await axios.post("http://localhost:5000/api/auth/register",formData)
        console.log("Backend response:", res.data)
        toast.success(res.data.message)
        setMsgType("success")

        setformData({
          name:"",
          uni_email:"",
          uni_id:"",
          password:"",
          role:"student",   //default student
          department:"",
          yearOfstudy:"",
          designation:""
        })
      }catch(err){
         console.error("Axios error:", err.response || err)
         toast.error(err.response?.data?.message || "registeration failed")
         setMsgType("error")
      }finally{
         setLoading(false)
      }
       
   }


   return(
      <div className='flex justify-end items-start bg-gray-100 pr-[60px] min-h-screen '>
        <img src={logo} className='absolute top-4 left-6 w-8 h-auto '/>
        
         <div className='flex flex-col w-[580px] h-[550px] rounded-[18px] p-[36px] gap-[32px] bg-white shadow-lg mt-[40px]'>
            <h2 className="font-jakarta font-semibold text-[24px] leading-[36px] tracking-normal w-[548px] h-[36px]">
             Join Campus Connect
            </h2>
            <div className='flex mb-1 gap-x-2'>
              {[{role:"student",icon:studentIcon},{role:"faculty",icon:facultyIcon}].map((item)=>(
               <button
                key={item.role} 
                type="button"
                onClick ={()=>(handleRoleChange(item.role))}
                className={`flex-1 flex flex-col items-center justify-center text-sm h-[59px] p-1 font-jakarta font-semibold rounded-md px-4 py-2 ${formData.role===item.role ? 
                  "bg-[#ece1f2] text-[#172230] border-2 border-black "
                   :"bg-white text-gray-700 border border-gray-300"}
                  
                   `}
                >
                  <img src={item.icon} className='w-5 h-5 border mb-1'/>
                  <span>{item.role.charAt(0).toUpperCase() + item.role.slice(1)}</span>
               </button>
              ) )}

            </div>
           

            <form onSubmit={handleSumbit} className="space-y-3">
           <div className="flex gap-x-4">
           {/* Name */}
           <div className="flex flex-col flex-1">
           <label htmlFor="name" className="mb-1 text-sm font-medium text-gray-900">
            Name
          </label>
          <input
          name="name"
          type="text"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded px-2 py-1 bg-[#ece1f2]"
          required
         />
        </div>

       {/* Uni Id */}
        <div className="flex flex-col flex-1">
        <label htmlFor="uni_id" className="mb-1 text-sm font-medium text-gray-900">
        Uni Id
       </label>
        <input
        name="uni_id"
        type="text"
        placeholder="Enter Uni Id"
        value={formData.uni_id}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
       />
      </div>
     </div>

        <div className="flex gap-x-4">
        {/* Department */}
        <div className="flex flex-col flex-1">
        <label htmlFor="department" className="mb-1 text-sm font-medium text-gray-900">
        Department
        </label>
        <select
        name="department"
        value={formData.department}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
        >
      <option value="">Select department</option>      
      <option value="Department of computing">Department of computing</option>
      <option value="Department of physics">Department of physics</option>
      <option value="Department of mathematics">Department of mathematics</option>
      <option value="Research department">Research department</option>
        </select>
       </div>

    {/* Year of Study */}
    {formData.role==="student" && (
    <div className="flex flex-col flex-1">
      <label htmlFor="yearOfstudy" className="mb-1 text-sm font-medium text-gray-900">
        Year of Study
      </label>
      <select
        name="yearOfstudy"
        placeholder="Select Year of Study"
        value={formData.yearOfstudy}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
      >
      <option value="">Select year of study</option>  
      <option value="1st year">1st year</option>
      <option value="2nd year">2nd year</option>
      <option value="3rd year">3rd year</option>
      <option value="4th year">4th year</option>
      </select>
    </div>
    )}

    {formData.role==="faculty" && (
    <div className="flex flex-col flex-1">
      <label htmlFor="designation" className="mb-1 text-sm font-medium text-gray-900">
        Designation
      </label>
      <input
        name="designation"
        type="text"
        placeholder="Enter Designation"
        value={formData.designation}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
      />
    </div>
    )}


   </div>
  
    <div className="flex gap-x-4">
     {/* email */}
     <div className="flex flex-col flex-1">
      <label htmlFor="uni_email" className="mb-1 text-sm font-medium text-gray-900">
        Universitymail Id
      </label>
      <input
        name="uni_email"
        type="email"
        placeholder="Enter Unimail Id"
        value={formData.uni_email}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
      />
    </div>

     {/* password */}
     <div className="flex flex-col flex-1">
      <label htmlFor="password" className="mb-1 text-sm font-medium text-gray-900">
        Password
      </label>
      <input
        name="password"
        type="password"
        placeholder="Enter password"
        value={formData.password}
        onChange={handleChange}
        className="border rounded px-2 py-1 bg-[#ece1f2]"
        required
      />
    </div>
   </div>
      <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-[#8636d6] text-white rounded hover:bg-violet-700"
        >
          {loading ? "Submitting..." : "Register"}
        </button>
  </form>
        <p className='flex flex-col items-center'>Already have an account?{""}
         <Link to="/login" className='text-blue-700 hover:underline'>Login</Link> 
        </p>
         </div>
         <ToastContainer position="top-center" autoClose={3000}/>
      </div> 
   )


}
export default Register