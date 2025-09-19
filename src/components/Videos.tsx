
"use client";
import React from "react";

const VideoSection1 = () => {
  return (
    <div className="flex items-center justify-center  py-10 bg-transparent">
      <video
        className="rounded-2xl shadow-lg w-[90%] md:w-[30%]"
        controls
        autoPlay
        loop
        muted
      >
        <source src="/afzal.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoSection1;