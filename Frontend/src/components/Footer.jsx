import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      {}
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8">
        {}
        <div>
          <h3 className="text-2xl font-bold text-emerald-500">MyApp</h3>
          <p className="mt-3 text-gray-400">
            Learn, Build & Grow with our tutorials and projects.
          </p>
        </div>

        {}
        <div className="flex md:justify-end items-center space-x-4">
          <a
            href="#"
            className="text-gray-400 hover:text-emerald-400 transition-colors text-xl"
          >
            
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-emerald-400 transition-colors text-xl"
          >
            
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-emerald-400 transition-colors text-xl"
          >
            
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-emerald-400 transition-colors text-xl"
          >
            
          </a>
        </div>
      </div>

      {}
      <div className="border-t border-gray-700">
        <p className="text-center text-sm text-gray-500 py-4">
           {new Date().getFullYear()} MyApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;