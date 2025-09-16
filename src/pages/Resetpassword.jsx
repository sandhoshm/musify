import { sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { _Auth } from '../Backend/Firebase';
import toast from 'react-hot-toast';
 
const ResetPassword = () => {
    let [email,setEmail]=useState("")
    function handleChange(e){
       setEmail(e.target.value)
    }
     async function handleSubmit(e){
     e.preventDefault();
try{
    await sendPasswordResetEmail(_Auth,email)
    toast.success("Reset mail sent to ${email} successfully")
} catch(err){
     console.log(err)
     toast.error(err.code)
}   }
  return (
    <section className="bg-slate-800 w-full h-[calc(100vh-70px)] flex justify-center flex-col items-center ">
      <header>
        <h1 className="text-3xl text-purple-300 font-bold mt-8 tracking-wider">
          Reset Password{" "}
        </h1>
      </header>
      <main>
        <form
          className="bg-slate-900 w-[400px] text-white mt-4 p-5"
          onSubmit={handleSubmit}
        >
          <div className="py-2">
            <label
              htmlFor="email"
              className="text-white font-bold tracking-widest"
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your Email"
              id="email"
              className="w-full border border-slate-300 rounded placeholder:text-white focus:outline-0 py-2 px-3"
              onChange={handleChange}
              name="email"
              value={email}
            />
          </div>
         
         
          <div className="py-2">
            <button className="bg-purple-500 text-white font-bold w-full py-2 px-3 rounded">
              {" "}
              Submit
            </button>
          </div>
          
          <div className="flex justify-center my-2">
           
            <NavLink to="/login" className="hover:text-blue-400 underline">Back to login</NavLink>

          </div>
        </form>
      </main>
    </section>
  )
}

export default ResetPassword