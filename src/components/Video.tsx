
// // "use client";
// // import React from "react";

// // const VideoSection = () => {
// //   return (
// //     <div className="flex items-center justify-center w-full py-10 bg-gray-900">
// //       <video
// //         className="rounded-2xl shadow-lg w-[90%] md:w-[70%]"
// //         controls
// //         autoPlay
// //         loop
// //         muted
// //       >
// //         <source src="/Muhammad Afzal.mp4" type="video/mp4" />
// //         Your browser does not support the video tag.
// //       </video>
// //     </div>
// //   );
// // };

// // export default VideoSection;


// "use client";
// import React from "react";

// const VideoSection = () => {
//   return (
//     <div className="flex items-center justify-center  py-10 flex-col md:flex-row">
//       <div className="max-w-lg  px-4">
//         <video
//           className="w-full h-auto rounded-2xl shadow-lg"
//           controls
//           autoPlay
//           loop
//           muted
//         >
//           <source src="/Muhammad Afzal.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//          <video
//           className="w-full h-auto rounded-2xl shadow-lg"
//           controls
//           autoPlay
//           loop
//           muted
//         >
//           <source src="/Muhammad Afzal.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>
//       </div>
//     </div>
//   );
// };

// export default VideoSection;

"use client";
import React from "react";

const VideoSection = () => {
  return (
    <div className="flex items-center justify-center w-full pt-14">
      <div className=" max-w-2xl px-5 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 ">
        {/* First Video */}
        <video
          className="w-full h-auto rounded-2xl shadow-lg border-2 border-teal-500"
          controls
          autoPlay
          loop
          muted
        >
          <source src="/Muhammad Afzal.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Second Video */}
        <video
          className="w-full h-auto rounded-2xl shadow-lg"
          controls
          autoPlay
          loop
          muted
        >
          <source src="/afzal.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default VideoSection;
