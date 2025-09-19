"use client";
import React from "react";
import { SparklesCore } from "../ui/sparkles";
import { NavbarDemo } from "../Navbar";
import Hero_page from "../Hero1";

export function SparklesPreview() {
  return (
    <div>
    <NavbarDemo/>
    <div className="h-auto relative w-full bg-white flex flex-col items-center  overflow-hidden rounded-md">
         
      <div className="w-full absolute inset-0 h-auto">

        <SparklesCore
        
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.3}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#000000"
        />

      </div>
            <div className="md:text-7xl  lg:text-6xl font-bold pb-10 text-black relative z-20">
            <Hero_page/>
      </div>
    </div>
    </div>

  );
}
