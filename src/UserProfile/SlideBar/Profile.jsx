import React from 'react'

import { Outlet } from 'react-router-dom'
import Profilecontnt from '../ProfileSlidebar'
import Navbar from '../../Navbar_Block/Navbar'

const Profile = () => {
  return (
 <section >
  <Navbar/>
  <span className='w-full h-[calc(100vh-70px)] bg-slate-600 flex'> 
  <Profilecontnt/>
  <Outlet/>
  </span>

     </section>
  )
}



export default Profile
