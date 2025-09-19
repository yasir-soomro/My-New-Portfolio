

"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top Section */}
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Muhammad Afzal</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Full Stack Developer passionate about building modern web apps and exploring AI & OpenAI Agents SDK.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-teal-400 transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-teal-400 transition">About</Link></li>
            <li><Link href="/blog" className="hover:text-teal-400 transition">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-teal-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-400" /> youremail@example.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-400" /> +92 300 0000000
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" /> Karachi, Pakistan
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Follow Me</h3>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-teal-500 transition">
              <Github className="w-5 h-5 text-white" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-teal-500 transition">
              <Linkedin className="w-5 h-5 text-white" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-800 rounded-full hover:bg-teal-500 transition">
              <Twitter className="w-5 h-5 text-white" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Muhammad Afzal. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
