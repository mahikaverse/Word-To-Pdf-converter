import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className='bg-white flex justify-between py-4 max-w-screen-2xl mx-auto container md:px-40 shadow-lg h-16 fixed'>
        <h1 className='text-2xl cursor-pointer font-bold'>word<span className='text-3xl text-pink-700'>To</span>pdf</h1>
        <h1 className='text-2xl cursor-pointer font-bold hover:scale-125 duration-300'>home</h1>
      </div>
    </div>
  )
}

export default Navbar
