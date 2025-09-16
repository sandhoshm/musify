import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdOutlineAccountBox } from "react-icons/md";
import { IoPersonAdd } from "react-icons/io5";
import { TbLockPassword } from "react-icons/tb";
import { MdAddAPhoto } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";

const Profilecontnt = () => {
  return (
    <section className='basis-[15%] bg-slate-800'>
      <ul className='text-[18px] font-bold ' >
        <li>
          <NavLink to="/profile" className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center  text-white gap-4 '><MdOutlineAccountBox/>My Account</NavLink>
          
        </li>
        
        <li>
          <NavLink to="/profile/addprofile"className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center text-white gap-3 '><IoPersonAdd />Add Profile</NavLink>
          
        </li>
        <li>
          <NavLink to="/profile/changepassword" className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center text-white gap-3'><TbLockPassword />
          Change Password</NavLink>
          
        </li>
        <li>
          <NavLink to="/profile/uploadphoto" className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center  text-white gap-3'><MdAddAPhoto />
          Upload Photo</NavLink>
          
        </li>
        <li>
          <NavLink to="/profile/setting" className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center text-white gap-3'><IoSettingsOutline />
          Setting</NavLink>
          
        </li>
      </ul>


    </section>
  )
    
  
}

export default Profilecontnt