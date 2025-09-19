// import React from "react";
// import VideoSection from "./Video";
// import { GrHtml5 } from "react-icons/gr";
// import { SiTailwindcss } from "react-icons/si";
// import { TiCss3 } from "react-icons/ti";
// import { TbBrandJavascript } from "react-icons/tb";
// import { SiTypescript } from "react-icons/si";
// import { RiNextjsLine } from "react-icons/ri";
// import { FaPython } from "react-icons/fa";
// import { IoLogoReact } from "react-icons/io5";

// const Skills = () => {
//   return (
//     <div className="w-full py-10">
//       <div className="w-full flex items-center justify-center mt-10">
//         <h1 className=" mt-2 mb-8 px-4 border-2 w-[180px] flex items-center text-2xl md:text-3xl justify-center py-4 border-teal-500 rounded-bl-[80px] rounded-tr-[80px] shadow-2xl ">
//           My Skills
//         </h1>
//       </div>
//       {/* Skills sections */}

//       <div className="flex items-center justify-center gap-8 flex-col md:flex-row px-4">
//         <div className="max-w-xs h--auto border-2  px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex items-center flex-col space-y-3">
//           <h1 className="text-2xl text-teal-500">Web development</h1>
//           <p className="text-justify text-gray-700">
//             Web Development is the process of designing, building, and
//             maintaining websites or web applications by combining programming,
//             database management, and user interface design to deliver
//             functional, interactive, and user-friendly digital experiences
//             accessible through the internet or an intranet.
//           </p>
//         </div>
//             <div className="max-w-xs h--auto border-2  px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex items-center flex-col">
//               <h2>Frontend Development</h2>
//               <div>

//               <button className="bg-orange-500 p-2 rounded-full text-white text-xl flex  items-center">
//             <GrHtml5 />
//                   </button>
//                   <h2>HTML</h2>
//                   <button className="bg-orange-500 p-2 rounded-full text-white text-xl flex flex-col items-center">
//             <GrHtml5 />
//                   </button>
//                   <h2>HTML</h2>
//                   <button className="bg-orange-500 p-2 rounded-full text-white text-xl flex flex-col items-center">
//             <GrHtml5 />
//                   </button>
//                   <h2>HTML</h2>
//                   <button className="bg-orange-500 p-2 rounded-full text-white text-xl flex flex-col items-center">
//             <GrHtml5 />
//                   </button>
//                   <h2>HTML</h2>
//               </div>

//             </div>
          
//         <div className="max-w-xs h--auto border-2  px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex items-center flex-col space-y-3 ">
//           <h1 className="text-2xl text-teal-500">Agentic AI</h1>
//           <p className="text-justify text-gray-700">
//             Agentic AI is a type of artificial intelligence that works as an
//             autonomous agent. It can understand its environment, make decisions,
//             and take actions to achieve goals without constant human control.
//             Unlike traditional AI that only answers prompts, Agentic AI can
//             reason, plan, use tools, work with other agents, and adapt to new
//             situations.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Skills;

// //  <GrHtml5 />
// //         <SiTailwindcss />
// //          <TiCss3 />
// //        <TbBrandJavascript />
// //         <SiTypescript />
// //         <IoLogoReact />
// //         <RiNextjsLine />
// //         <FaPython />


import React from "react";
import { GrHtml5 } from "react-icons/gr";
import { SiTailwindcss } from "react-icons/si";
import { TiCss3 } from "react-icons/ti";
import { TbBrandJavascript } from "react-icons/tb";
import { SiTypescript } from "react-icons/si";
import { RiNextjsLine } from "react-icons/ri";
import { FaPython } from "react-icons/fa";
import { IoLogoReact } from "react-icons/io5";

const Skills = () => {
  return (
    <div className="w-full py-10">
      {/* Heading */}
      <div className="w-full flex items-center justify-center mt-10">
        <h1 className="mt-2 mb-8 px-4 border-2 w-[180px] flex items-center text-2xl md:text-3xl justify-center py-4 border-teal-500 rounded-bl-[80px] rounded-tr-[80px] shadow-2xl">
          My Skills
        </h1>
      </div>

      {/* Skills Sections */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 px-4">
        
        {/* Web Development Card */}
        <div className="max-w-xs h-auto border-2 px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex flex-col items-center space-y-3">
          <h1 className="text-2xl text-teal-500">Web Development</h1>
          <p className="text-justify text-gray-700">
            Web Development is the process of designing, building, and
            maintaining websites or web applications by combining programming,
            database management, and user interface design to deliver
            functional, interactive, and user-friendly digital experiences
            accessible through the internet or an intranet.
          </p>
        </div>

        {/* Frontend Development Card */}
        <div className="max-w-xs h-auto border-2 px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex flex-col items-center space-y-4">
          <h2 className="text-2xl text-teal-500">Frontend Development</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <button className="bg-orange-500 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <GrHtml5 />
              </button>
              <p className="mt-1 text-sm">HTML</p>
            </div>
            <div>
              <button className="bg-blue-500 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <TiCss3 />
              </button>
              <p className="mt-1 text-sm">CSS</p>
            </div>
            <div>
              <button className="bg-cyan-500 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <SiTailwindcss />
              </button>
              <p className="mt-1 text-sm">Tailwind</p>
            </div>
            <div>
              <button className="bg-yellow-400 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <TbBrandJavascript />
              </button>
              <p className="mt-1 text-sm">JavaScript</p>
            </div>
            <div>
              <button className="bg-blue-600 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <SiTypescript />
              </button>
              <p className="mt-1 text-sm">TypeScript</p>
            </div>
            <div>
              <button className="bg-sky-500 p-2 rounded-full text-white text-xl flex items-center justify-center">
                <IoLogoReact />
              </button>
              <p className="mt-1 text-sm">React</p>
            </div>
            <div>
              <button className="bg-black p-2 rounded-full text-white text-xl flex items-center justify-center">
                <RiNextjsLine />
              </button>
              <p className="mt-1 text-sm">Next.js</p>
            </div>
            <div>
              <button className=" shadow-2xl border p-2 rounded-full bg-amber-500 text-xl flex items-center justify-center text-white">
                <FaPython />
              </button>
              <p className="mt-1 text-sm">Python</p>
            </div>
          </div>
        </div>

        {/* Agentic AI Card */}
        <div className="max-w-xs h-auto border-2 px-5 py-8 shadow-2xl rounded-lg border-teal-500 flex flex-col items-center space-y-3">
          <h1 className="text-2xl text-teal-500">Agentic AI</h1>
          <p className="text-justify text-gray-700">
            Agentic AI is a type of artificial intelligence that works as an
            autonomous agent. It can understand its environment, make decisions,
            and take actions to achieve goals without constant human control.
            Unlike traditional AI that only answers prompts, Agentic AI can
            reason, plan, use tools, work with other agents, and adapt to new
            situations.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Skills;
