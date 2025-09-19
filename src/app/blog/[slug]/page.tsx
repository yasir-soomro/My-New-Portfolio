

"use client";

import { Blog } from "@/lib/blog";
import { notFound } from "next/navigation";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import Blogs from "@/components/Blog";

interface Props {
  params: { slug: string };
}

const BlogPage = ({ params }: Props) => {
  const blog = Blog.find((item) => item.slug === params.slug);

  if (!blog) return notFound();

  return (
    <section className="w-full min-h-auto bg-white">
      {/* Container with consistent responsive padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-6 sm:py-8 md:py-12 lg:py-16">
        
        {/* Blog Header Image */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <div className="relative aspect-[10/9] sm:aspect-[10/9] md:aspect-[10/10] lg:aspect-[14/10] rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 80vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            
            {/* Title overlay */}
            <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-8">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white text-center drop-shadow-2xl leading-tight max-w-4xl">
                {blog.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Blog Meta Info */}
        <div className="max-w-4xl mx-auto mb-6 sm:mb-8 lg:mb-12">
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between text-gray-600 text-sm sm:text-base gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg">✍️</span>
              <span className="font-medium text-gray-700">{blog.name}</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg">📅</span>
              <span className="font-medium text-gray-700">{blog.date}</span>
            </div>
          </div>
        </div>

        {/* Blog Content */}
        <article className="max-w-4xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <div className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl prose-teal max-w-none px-4 sm:px-6 md:px-8 prose-headings:text-gray-800 prose-headings:font-bold prose-h1:text-xl prose-h1:sm:text-2xl prose-h1:lg:text-3xl prose-h2:text-lg prose-h2:sm:text-xl prose-h2:lg:text-2xl prose-p:text-sm prose-p:sm:text-base prose-p:lg:text-lg prose-p:leading-relaxed prose-strong:text-teal-700 prose-a:text-teal-600 prose-a:hover:text-teal-700 prose-blockquote:border-teal-500 prose-blockquote:bg-teal-50 prose-blockquote:p-4 prose-blockquote:rounded-lg prose-ul:space-y-2 prose-ol:space-y-2 prose-li:text-sm prose-li:sm:text-base prose-li:lg:text-lg">
            <div className="leading-relaxed text-justify space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="first-letter:text-4xl sm:first-letter:text-5xl lg:first-letter:text-6xl first-letter:font-bold first-letter:text-teal-600 first-letter:float-left first-letter:mr-2 sm:first-letter:mr-3 first-letter:mt-1">
                <ReactMarkdown>
                  {blog.content}
                </ReactMarkdown>
              </div>
            </div>
          </div>
        </article>

        {/* Action Buttons */}
        <div className="max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 px-4 sm:px-6">
            <Link
              href="/blog"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base lg:text-lg font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="mr-2">←</span>
              Back to Blogs
            </Link>
            
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 bg-white hover:bg-gray-50 text-teal-600 text-sm sm:text-base lg:text-lg font-semibold border-2 border-teal-600 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="mr-2">↑</span>
              Back to Top
            </button>
          </div>
        </div>

        {/* Related Blogs Section */}
        <div className="border-t-2 border-gray-200 pt-8 sm:pt-12 lg:pt-16">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <div className="inline-flex items-center justify-center space-x-2 sm:space-x-3 mb-4">
              <span className="text-2xl sm:text-3xl lg:text-4xl">📌</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800">
                Related Blogs
              </h2>
            </div>
            <div className="w-20 sm:w-24 lg:w-32 h-1 bg-teal-500 rounded-full mx-auto"></div>
          </div>
          
          {/* Related blogs component wrapper */}
          <div className="-mx-4 sm:-mx-6 md:-mx-8 lg:-mx-12 xl:-mx-16">
            <Blogs />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPage;