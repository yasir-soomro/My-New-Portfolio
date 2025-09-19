"use client";
import { TypewriterEffectSmooth } from "../ui/typewriter-effect";
export function TypewriterEffectSmoothDemo() {
  const words = [
    {
      text: "Hey",
    },
    {
      text: "I'm a Afzal Soomro",
    },
    {
      text: "Full Stack",
    },
    {
      text: "+",
    },
    {
      text: "AI Developer",
      className: "text-teal-500 dark:text-teal-500",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center   ">
      
      <TypewriterEffectSmooth words={words} />
      <div className="flex max-w-sm flex-col flex-wrap md:flex-row  md:space-y-0 space-x-0 md:space-x-4">
        
      </div>

    </div>
  );
}
