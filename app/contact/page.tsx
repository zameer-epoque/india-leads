"use client";

import React from "react";

export default function ContactPage() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Page Heading */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Get In Touch With Us
          </h1>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Have questions about our verified real estate leads? 
            Our team is ready to help you grow your business with trusted solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">

          {/* Left Side - Contact Info */}
          <div className="space-y-8">

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Office Address
              </h3>
              <p className="text-gray-600 leading-relaxed">
                India Leads <br />
                Hyderabad, Telangana <br />
                India
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Email Address
              </h3>
              <p className="text-gray-600">
                support@indialeads.in
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                Phone Number
              </h3>
              <p className="text-gray-600">
                +91 98765 43210
              </p>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-xl">

            <h3 className="text-2xl font-semibold text-gray-800 mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-6">

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-medium">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full font-semibold text-white 
                bg-gradient-to-r from-teal-500 via-orange-500 to-yellow-400 
                hover:scale-105 hover:shadow-xl transition duration-300"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
