"use client";

import Image from "next/image";
import { Blog } from "@/lib/blog";
import React from "react";
import Link from "next/link";

export const Blogs = () => {
  return (
    <section className="w-full min-h-screen bg-white">
      {/* Container */}
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 lg:py-16">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-800">
            Latest Blogs
          </h1>
          <p className="text-gray-600 mt-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto">
            Explore tutorials, guides, and tips to level up your web development journey.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 lg:gap-10">
          {Blog.map((item, idx) => (
            <article
              key={idx}
              className="bg-white shadow-sm hover:shadow-xl transition-all duration-300 ease-in-out flex flex-col h-full rounded-xl border border-gray-100 hover:border-teal-200"
            >
              {/* Blog Image */}
              <Link href={`/blog/${item.slug}`} className="relative block group">
                <div className="relative w-full aspect-[10/9] overflow-hidden rounded-t-xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority={idx < 4}
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                </div>
              </Link>

              {/* Blog Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="border-t-2 border-teal-500 mb-3"></div>

                <Link href={`/blog/${item.slug}`} className="group">
                  <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 group-hover:text-teal-600 line-clamp-2 mb-3">
                    {item.title}
                  </h2>
                </Link>

                <p className="text-gray-600 text-sm md:text-base line-clamp-3 flex-grow">
                  {item.para}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between mt-4 pt-2 border-t border-gray-100 text-gray-500 text-xs sm:text-sm">
                  <div className="flex items-center gap-1">
                    <span>✍️</span>
                    <span className="truncate max-w-[100px] font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>📅</span>
                    <span className="whitespace-nowrap font-medium">{item.date}</span>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="flex-1 bg-teal-500 text-white px-4 py-2.5 rounded-lg hover:bg-teal-600 transition text-sm font-medium text-center shadow-sm"
                  >
                    {item.Button1}
                  </Link>
                  <Link
                    href="/blog"
                    className="flex-1 border border-teal-500 text-teal-600 px-4 py-2.5 rounded-lg hover:bg-teal-50 transition text-sm font-medium text-center"
                  >
                    {item.Button2}
                  </Link>
                </div>

                <div className="border-t-2 border-teal-500 mt-4"></div>
              </div>
            </article>
          ))}
        </div>

        {/* Load More for small screens */}
        <div className="text-center mt-12 block sm:hidden">
          <Link href={`/blog`}>
            <button className="bg-teal-500 text-white px-6 py-3 rounded-lg hover:bg-teal-600 transition text-sm font-medium shadow-sm">
              Load More Blogs
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
