

// import Image from 'next/image'
// import React from 'react'

// const About = () => {
//   return (
//     <div className='flex flex-col md:flex-row items-center px-4'>
        
//         <div className="max-w-1/2 mx-auto text-center space-y-4 md:text-xl">
//   <h1 className="text-3xl font-bold text-teal-500">Hello! 👋</h1>
//   <p className="text-lg text-gray-700 dark:text-gray-300">
//     My name is <span className="font-semibold text-teal-400">Sinan</span>, and I specialize in 
//     <span className="font-semibold"> Web Development</span> using 
//     <span className="font-semibold"> HTML, CSS, JavaScript, and React</span>.
//   </p>

//   <p className="text-gray-600 dark:text-gray-400">
//     I am a highly motivated individual and an eternal optimist, dedicated to writing 
//     <span className="font-medium"> clear, concise, and robust code</span> that works. 
//     I strive to never stop learning, improving, and pushing my skills forward.
//   </p>

//   <p className="text-gray-600 dark:text-gray-400">
//     Beyond coding, I enjoy <span className="font-medium">writing blogs</span>, 
//     exploring <span className="font-medium">photography</span>, 
//     and diving into new hands-on projects that spark creativity.
//   </p>

//   <p className="text-gray-600 dark:text-gray-400">
//     I value <span className="font-medium">challenging perspectives</span> and love seeing 
//     the world through fresh eyes — both in technology and in life.
//   </p>
// </div>
           
//         <div>
//              <Image src="/about.png" alt="" width={300} height={300} />
//         </div>

//     </div>
//   )
// }

// export default About



"use client";

import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <section className="w-full bg-white dark:bg-gray-950 mt-10 py-16 px-4 sm:px-10 md:px-12 lg:px-20">
      <div  className="w-full flex items-center justify-center">

    <h1 className=" mt-2 mb-8 px-4 border-2 w-[180px] flex items-center text-2xl md:text-3xl justify-center py-10 border-teal-500 rounded-bl-[80px] rounded-tr-[80px] shadow-2xl ">About Me</h1>
      </div>
   
      <div className="flex flex-col md:flex-row items-center gap-12 md:text-xl text-justify">
        
        {/* Text Section */}
        <div className="flex-1  md:text-left space-y-3 border-2 border-teal-500 px-4 py-5 shadow-2xl rounded-xl ">
          <h1 className="text-3xl md:text-4xl font-extrabold text-teal-500">
            Hello! 
          </h1>
          <p className="text-base font-extralight md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            My name is{" "}
            <span className=" text-teal-400 font-bold">Afzal</span>, and I
            specialize in{" "}
            <span className="font-extralight">Web Development</span> using{" "}
            <span className="">HTML, CSS, Typescript, and Nextjs</span>.
          </p>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-extralight">
            I am a highly motivated individual and an eternal optimist, dedicated to
            writing <span className="">clear, concise, and robust code</span> 
            that works. I strive to never stop learning, improving, and pushing my skills
            forward.
          </p>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-extralight">
            Beyond coding, I enjoy <span className="">writing blogs</span>, 
            exploring <span className="">photography</span>, and diving into 
            new hands-on projects that spark creativity.
          </p>

          <p className="text-gray-600 dark:text-gray-400 font-extralight leading-relaxed">
            I value <span className="font-extralight">challenging perspectives</span> and love
            seeing the world through fresh eyes — both in technology and in life.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/mas.png"
            alt="About Me"
            width={350}
            height={350}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out"
          />


        </div>
        
      </div>
    </section>
  );
};

export default About;
