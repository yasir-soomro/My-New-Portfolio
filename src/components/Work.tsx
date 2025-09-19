
import Image from 'next/image'
import React from 'react'
import Pro from './Pro'

const Work = () => {
  return (
    <div>
          <div  className="w-full flex items-center justify-center">

    <h1 className=" mt-2 mb-8 px-4 border-2 w-[180px] flex items-center text-2xl md:text-2xl justify-center py-4 border-teal-500 rounded-bl-[80px] rounded-tr-[80px] shadow-2xl ">My Projects</h1>
      </div>
      <div className='flex flex-col md:flex-row items-center gap-10 md:gap-0 justify-around'>
         <Pro/>
      <div className=' flex flex-col items-center justify-center px-4'>
        <div className='max-w-xs border-2 flex shadow-2xl border-teal-500 px-2 items-center justify-center'>  
        <Image 
        src={"/Dual-screen.png"}
        alt=''
        width={200}
        height={200}
        className='invert'
        />
      <p className='text-xs font-extralight text-gray-700 text-justify px-1 py-2'>
            Passionate about creating modern, responsive, and user-friendly websites
        </p>
        </div>
         <div className='max-w-[55px] h-[100px] border-l-12 border-r-12 border-teal-500 flex flex-col text-xs flex-wrap shadow-2xl'>
            
         </div>
         <div className='max-w-[170px] h-[50px] border-2 border-teal-500 text-sm  text-center text-gray-700 shadow-2xl'>
            First, solve the problem. Then, write the code
         </div>
      </div>
      </div>

    </div>
  )
}

export default Work



