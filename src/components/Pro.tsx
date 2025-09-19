
import Image from "next/image";
import React from "react";

const Pro = () => {
  return (
    <div className=" flex flex-col items-center justify-center px-4 ">
      {/* Heading */}
      

      {/* Cards Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl px-4">
        {/* Stopwatch Card */}
        <div className="bg-white border-2 border-teal-500 rounded-2xl shadow-xl p-4 flex flex-col items-center">
          <Image
            src="/watch.jpeg"
            alt="Stopwatch"
            width={300}
            height={200}
            className="rounded-lg object-cover"
          />
          <p className="mt-4 text-sm md:text-base text-gray-700 text-center px-2">
            Stopwatch – Track time precisely with lap functionality and a smooth
            UI.
          </p>
        </div>

        {/* Timer Card */}
        <div className="bg-white border-2 border-teal-500 rounded-2xl shadow-xl p-4 flex flex-col items-center">
          <Image
            src="/timer.jpeg"
            alt="Timer"
            width={300}
            height={200}
            className="rounded-lg object-cover"
          />
          <p className="mt-4 text-sm md:text-base text-gray-700 text-center px-2">
            Timer – Stay on track with a responsive design and accurate timing
            features.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Pro;
