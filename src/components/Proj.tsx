import Image from "next/image";
import Link from "next/link";
import React from "react";

interface WorkProps {
  title: string;
  description: string;
  tech: string[];
  link: string;
  image: string;
}

const Proj: React.FC<WorkProps> = ({ title, description, tech, link, image }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col">
      {/* Aspect ratio container */}
      <div className="w-full aspect-[10/8] relative mb-4">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-lg"
          sizes="(max-width: 768px) 100vw, 
                 (max-width: 1200px) 50vw, 
                 33vw"
        />
      </div>

      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600 mb-3">{description}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {tech.map((t, i) => (
          <span
            key={i}
            className="text-xs bg-gray-200 px-2 py-1 rounded-md text-gray-700"
          >
            {t}
          </span>
        ))}
      </div>

      <Link
        href={link}
        target="_blank"
        className="mt-auto inline-block text-center bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-700"
      >
        View Project
      </Link>
    </div>
  );
};

export default Proj;
