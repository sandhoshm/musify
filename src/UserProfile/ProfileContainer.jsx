import React from 'react'

import { Outlet } from 'react-router-dom'
import Profilecontnt from './ProfileContent'
import ProfileSlidebar from './ProfileSlidebar'
const ProfileCntainer = () => {
  return (
 <section className='w-full h-[calc(100vh-70px)] bg-slate-600 flex'>
   <Outlet/>
     <ProfileSlidebar/>
     <Profilecontnt/>
   
 </section>
  )
}

export default ProfileCntainer
