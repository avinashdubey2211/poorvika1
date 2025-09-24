
import React from "react";
import { FaHome, FaPhone, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 lg:p-10 bg-gray-200 min-h-screen">
      {/* Left Section */}
      <div className="w-full lg:w-72 bg-white shadow-lg rounded-xl p-4 md:p-6 flex flex-col gap-4 flex-shrink-0">
        <h2 className="h-10 w-full bg-gray-300 flex items-center justify-center text-lg font-semibold rounded">
          Contact
        </h2>

        {/* Address */}
        <div className="flex flex-col gap-1 text-sm mt-4">
          <div className="flex items-center gap-2">
            <FaHome className="text-gray-600" />
            <p>Head Office</p>
          </div>
          <p>Poorvika Mobiles Pvt Ltd</p>
          <p>Admin Office No.30, Arcot Road,</p>
          <p>Kodambakkam, Chennai- 600 024</p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 text-sm mt-2">
          <FaPhone className="text-gray-600" />
          <p>044-43666666</p>
        </div>

        {/* Working Hours */}
        <div className="flex items-center gap-2 text-sm mt-2">
          <FaClock className="text-gray-600" />
          <p>10 AM to 10 PM</p>
        </div>
      </div>

      {/* Right Section - Contact Form */}
      <div className="flex-1 bg-white rounded-xl shadow-lg p-4 md:p-6 lg:p-8 flex flex-col gap-6">
        <h1 className="h-10 w-full bg-gray-300 flex items-center justify-start text-lg font-semibold rounded px-4">
          Contact Form
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="flex flex-col gap-2">
            <label className="block text-sm font-medium">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 border rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="block text-sm font-medium">Mobile Number</label>
            <input
              type="text"
              placeholder="Enter mobile number"
              className="w-full p-3 border rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="block text-sm font-medium">Message</label>
          <textarea
            placeholder="Write your message..."
            className="w-full h-48 p-3 border rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />
        </div>

        <div className="flex justify-start">
          <button className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition w-full md:w-auto">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
