import React from 'react'
import { Outlet } from 'react-router-dom'

const AlbumContent = () => {
  return (
    <section className='basis-[85%] bg-slate-950 text-white'>
  <Outlet/>
 </section>
  )
}

export default AlbumContent
