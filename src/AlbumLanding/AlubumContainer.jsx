import React from 'react'
import AlbumContent from './AlbumContent'
import AlbumSlidepage from './AlbumSlidepage'
import Navbar from '../Navbar_Block/Navbar'

const AlubumContainer = () => {
  return (
    <>
     <Navbar/>
    <section className='w-full h-[calc(100vh-70px)] bg-slate-600 flex'>
    <AlbumSlidepage/>
    <AlbumContent/>
    </section>
    </>
  )
}

export default AlubumContainer
