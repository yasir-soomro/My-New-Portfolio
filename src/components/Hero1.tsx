
"use client";
import React from "react";
import ColourfulText from "./ui/colourful-text";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { TextGenerateEffectDemo } from "./aceternity/Para";
import TextEffect from "./text";
import { FaWhatsapp } from "react-icons/fa";
import Card from "./Card";


const Hero_page = () => {
  return (
    <section className="relative top-14 bg-transparent py-10 px-6 md:px-12 lg:px-20">
      {/* Title */}
      <div className="text-center">
        <h1 className="text-2xl md:text-5xl font-extrabold leading-tight">
          <ColourfulText text="Web & AI Developer" />
        </h1>
        <p className="mt-4 text-gray-500 text-sm md:text-base">
          Building modern web apps & AI-powered solutions
        </p>
      </div>
       <div>

      {/* Main flex container */}
      <div className="mt-12 flex  flex-col-reverse  md:flex-row items-center md:gap-20 justify-between gap-8">
        {/* Profile Card */}
        <div className="Profile">
          <Image
            src="/Profile.png"
            alt="Profile"
            width={100}
            height={100}
            className="rounded-full border-2 border-teal-400 shadow-md"
          />
          <h1 className="text-xl font-bold text-teal-400">Muhammad Afzal</h1>
          <h2 className="text-sm uppercase tracking-wide text-gray-600 dark:text-gray-300">
            Web Developer
          </h2>

          {/* Contact Section */}
          <div className="flex flex-col gap-3 mt-4 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <Image src="/icon-mail.png" alt="" width={15} height={15} />
              <span>soomroyasir@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Image src="/icon.png" alt="Pakistan" width={15} height={15} />
              <span className="text-green-700">Pakistan</span>
            </div>
            <div className="flex items-center gap-2">
              <Image src="/icon-link.png" alt="" width={15} height={15} />
              <Link href={"/https://github.com/Muhammad-Afzal557"}>
                My Github Link
              </Link>
            </div>
            <h1 className="text-2xl">Core Skills</h1>
            <div className="flex flex-wrap gap-3">
              <button className="btn"> HTML</button>
              <button className="btn">Tailwind Css</button>
              <button className="btn">React</button>

              <button className="btn">Nextjs</button>

              <button className="btn">Typescript</button>

              <button className="btn">python</button>
              <button className="btn">Javascript</button>
            </div>
            <a
              href="/CV.pdf"
              download
              className="Dbtn hover:text-black group flex items-center gap-2"
            >
              Download CV
              <Download className="w-4 h-4 text-white group-hover:text-black" />
            </a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-14 md:gap-20">

        <div className="flex flex-col max-w-md rounded-lg border border-teal-500 px-4 bg-white shadow-2xl ">
          <div>
            <TextEffect/> 
          </div>
          <h2 className="text-justify text-xs text-gray-700 max-w-xs px-4"><TextGenerateEffectDemo/></h2>
          <h2 className="px-4 py-4 text-teal-400 flex justify-between text-xl">LET&apos;S TALK ON
            <a
      href="https://wa.me/923253086449" // replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className=""
    >
      <FaWhatsapp className="w-10 h-10 text-green-500" />
    
    </a>
          </h2>
        </div>
        <Card/>
       </div>
       </div>

      </div>
    </section>
  );
};

export default Hero_page;

