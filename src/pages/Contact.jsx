// src/pages/Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white body-font relative">
      <div className="container px-5 py-24 mx-auto flex flex-col items-center">
        <div className="lg:w-1/2 md:w-2/3 bg-white text-gray-800 rounded-2xl shadow-xl p-10">
          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-4">
            Contact Me
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Feel free to reach out for collaborations or just a friendly hello 👋
          </p>
          <form>
            <div className="relative mb-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-indigo-300 text-gray-700 py-2 px-4 outline-none transition-all duration-200"
              />
            </div>
            <div className="relative mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-indigo-300 text-gray-700 py-2 px-4 outline-none transition-all duration-200"
              />
            </div>
            <div className="relative mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                className="w-full rounded-lg border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-indigo-300 text-gray-700 py-2 px-4 h-32 resize-none outline-none transition-all duration-200"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full text-lg font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 py-3 px-6 rounded-lg shadow-md hover:opacity-90 transition-all duration-200"
            >
              Send Message
            </button>
          </form>

          {/* Email Section at Bottom */}
          <div className="mt-10 text-center">
            <p className="text-sm text-gray-600">Or reach me directly at:</p>
            <a
              href="mailto:youremail@example.com"
              className="text-indigo-600 font-medium hover:underline"
            >
              sanjanassanju606@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
