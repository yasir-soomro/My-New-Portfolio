
"use client";

import React from "react";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";

const ContactPage = () => {
  return (
    <section className="w-full min-h-screen bg-white mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Let’s Connect
          </h1>
          <p className="text-gray-600 mt-3 text-base sm:text-lg max-w-2xl mx-auto">
            Have an idea or want to collaborate? Fill out the form or
            book a call — I’ll get back to you soon.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sm:p-8">
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-200 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-200 outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  placeholder="Write your message..."
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-teal-500 focus:ring-1 focus:ring-teal-200 outline-none resize-none transition"
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="w-full bg-teal-500 text-white py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-teal-600 transition-colors"
                >
                  Send Message
                </button>

                {/* Book a Call */}
                <a
                       href="https://wa.me/923253086449" // replace with your WhatsApp number

                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full  text-black border-teal-500 border-1 py-3 rounded-lg text-sm sm:text-base font-medium  transition-colors flex items-center justify-center"
                  
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Call
                </a>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Email</h3>
                <p className="text-gray-600 text-sm sm:text-base">soomroyasir81@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Phone</h3>
                <p className="text-gray-600 text-sm sm:text-base">+923253086449</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Location</h3>
                <p className="text-gray-600 text-sm sm:text-base">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

{/* Map */}
<div className="mt-16 rounded-xl overflow-hidden border border-gray-200">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28932.76858540584!2d67.0348078!3d24.8607343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33bb10f97aef9%3A0xdac2ddf04e3d6b7!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1693426542001!5m2!1sen!2s"
    width="100%"
    height="400"
    loading="lazy"
    className="w-full border-0"
    allowFullScreen
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

      </div>
    </section>
  );
};

export default ContactPage;
