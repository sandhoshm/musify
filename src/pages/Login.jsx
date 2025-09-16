import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { _Auth } from '../Backend/Firebase';
import toast from 'react-hot-toast';
import { NavLink, useNavigate } from 'react-router-dom';

const Login = () => {
  let [eye,seteye]=useState(false)
  let [data,setdata]=useState({
    email:"",
    password:""
  })
  let navigate=useNavigate()
  function handlechange(e){
    setdata({...data,[e.target.name]:e.target.value})
  }
  async function handlesubmit(e){

    e.preventDefault()
    try{
      let userdata=await signInWithEmailAndPassword(_Auth,email,password);
    console.log(userdata)
    if(userdata.user.emailVerified){
      toast.success("Successfully Login by"+userdata.user.email)
      navigate("/")
    }
    else{
      toast.error("Email is not verified")
    }
    }
    catch(error){
      toast.error("Error"+error.code)
    }
  }
  let {email,password}=data
  return (
    <section className="flex flex-col items-center h-[calc(100vh-70px)] bg-slate-800">
          <header className=" mt-10">
            <h1 className="tracking-widest text-3xl font-bold text-purple-300">
              Login
            </h1>
          </header>
          <main className=" bg-slate-900 w-[400px] mt-3 pt-2">
            <form className="p-4" onSubmit={handlesubmit}>
              
              <div className="py-2">
                <label
                  htmlFor="email"
                  className="text-white  font-bold tracking-widest"
                >
                  Email:
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={handlechange}
                  className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white text-white"
                />
              </div>
              <div className="py-2 relative">
                <label
                  htmlFor="pass"
                  className="text-white  font-bold tracking-widest"
                >
                  Password:
                </label>
                <input
                  type={eye?"text":"password"}
                  placeholder="Enter Your Password"
                  id="password"
                  name='password'
                  value={password}
                  onChange={handlechange}
                  className="border-1 border-white outline-0 w-full p-2 rounded-md placeholder:text-white text-white"
                />
                <div className="absolute top-11 right-5" onClick={()=>seteye(!eye)}>{eye?<FaEye className="text-white"/>:<FaEyeSlash  className="text-white"/>}</div>
    
              </div>
              <div className='text-white flex justify-between'>
                <h1>Forgot Password?</h1>
                <NavLink to="/reset" className="underline">Reset Password</NavLink>
              </div>
              <div>
                <button className="w-full text-center bg-purple-600 hover:bg-purple-700 text-white rounded-md p-2 mt-2">
                  Login
                </button>
              </div>
              <div className=' text-white text-center my-2'>
               
                <NavLink to="/register" className=" hover:text-blue-400">Don't have an account?</NavLink>
              </div>
            </form>
          </main>
        </section>
  )
}

export default Login