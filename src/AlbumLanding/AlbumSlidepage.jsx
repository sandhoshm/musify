import React from 'react'
import { NavLink } from 'react-router-dom'

const AlbumSlidepage = () => {
  return (
    <section className='basis-[15%] bg-slate-800'>
    <ul className='text-[18px] font-bold ' >
      <li>
        <NavLink to="/" className='  hover:bg-slate-500 p-2  m-2 rounded-2xl flex items-center  text-white gap-4 '>Albums</NavLink>
        
      </li>
      
      </ul>
  </section>
  )
}

export default AlbumSlidepage
