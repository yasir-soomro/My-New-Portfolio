import Proj from "@/components/Proj";
import Work from "@/components/Work";
import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Time Zone Website",
      description: "A responsive web app to check and compare time zones worldwide.",
      tech: ["Next.js", "TypeScript", "TailwindCSS"],
      link: "https://time-zone-website-pi.vercel.app/",
      image: "/timezone.png",
    },
    {
      title: "AI-Chatbot",
      description: "An AI-powered chatbot that provides interactive and human-like conversations, built using modern AI frameworks.",
      tech: ["SDK", "Python", "Chainlit"],
      link: "https://ollama.ai/",
      image: "/LLM.png",
    },
     {
      title: "Currency Converter ",
      description: "A real-time currency converter with support for multiple currencies, providing instant and accurate exchange rates",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      link: "https://currency-exchange-rate-beta.vercel.app/",
      image: "/currency.png",
    },
    {
      title: "Stopwatch ",
      description: "A clean and responsive stopwatch app with start, pause, and reset features, built for smooth use on any device.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      link: "https://timer-stopwatch-projects.vercel.app/",
      image: "/watch.jpeg",
    },
    {
      title: "Stopwatch & Timer",
      description: "A responsive countdown timer with start, pause, and reset features, designed for accuracy and ease of use.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      link: "https://timer-stopwatch-projects.vercel.app/",
      image: "/timer.jpeg",
    },
    // 👉 Add more projects here
  ];

  return (
    <div className="w-full max-w-6xl mx-auto py-10 mt-10 px-4 space-y-20">
      <Work/>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Proj key={index} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
