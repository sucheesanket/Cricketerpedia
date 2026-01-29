import React from 'react'

const Navbar = () => {
  return (
    <div className='flex h-15 items-center justify-between px-20 '>
      <div className='font-semibold uppercase  bg-white rounded-full py-2 px-3'><a href="#">Crickterpedia</a></div>
      <div className='flex gap-16 capitalize bg-white rounded-full py-2 px-3'>
        <a href="#">Home</a>
        <a href="#">about</a>
        <a href="#">work</a>
        <a href="#">resources</a>
        <a href="#">Contact US</a>
        <a href="#">FAQ</a>
      </div>
      <div className=' bg-white rounded-full py-2 px-3'>
        <a href="#">heyy.sankeett@gmail.com</a>
      </div>
    </div>
  )
}

export default Navbar
