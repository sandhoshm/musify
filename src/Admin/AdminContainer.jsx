import React from 'react'
import AdminSlidebar from './AdminSlidebar'
import AdminContent from './AdminContent'
import Navbar from '../Navbar_Block/Navbar'

const AdminContainer = () => {
  return (
    <>
      <Navbar/>
    <section className='w-full h-[calc(100vh-70px)] bg-slate-600 flex'>
    <AdminSlidebar/>
    <AdminContent/>
    </section>
    </>
    
  )
}

export default AdminContainer
