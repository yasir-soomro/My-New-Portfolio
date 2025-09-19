
// import React from 'react'

// const Card = () => {
//   return (
//     <div className=' max-w-xs h-[400px] rounded-[80px] bg-stone-950 border px-10 py-10 text-white text-sm'>
        
//         <h1 className='max-w-[130px] text-center'>
//             4 Programming Languages
//             <p></p>
//         </h1>
//     <h1 className='max-w-[130px] text-center'>
//             4 Programming Languages
//             <p></p>
//         </h1>
//         <h1 className='max-w-[130px] text-center'>
//             4 Programming Languages
//             <p></p>
//         </h1>


//     </div>
//   )
// }

// export default Card


"use client";
import React from "react";

const Card = () => {
  const items = [
    "JavaScript",
    "TypeScript",
    "Python",
    "C++",
  ];

  return (
    <div className="max-w-xs h-[400px] rounded-3xl bg-white border border-gray-800 px-6 py-8 text-white shadow-lg hover:shadow-xl transition-transform hover:scale-105 flex flex-col justify-between">
      {/* Card Header */}
      <div className="text-center">
        <h1 className="text-xl font-bold mb-2 text-teal-400">
          Programming Languages
        </h1>
        <p className="text-sm text-gray-400">
          A few languages I work with
        </p>
      </div>

      {/* List of Languages */}
      <ul className="space-y-3 text-center">
        {items.map((lang, idx) => (
          <li
            key={idx}
            className="py-2 px-4 bg-gray-800 rounded-xl text-sm font-medium hover:bg-teal-500 hover:text-white transition"
          >
            {lang}
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <div className="flex justify-center mt-4">
        <button className="px-5 py-2 bg-teal-500 rounded-full text-sm font-semibold hover:bg-teal-600 transition">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Card;
