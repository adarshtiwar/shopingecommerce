import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-sky-500 via-blue-700 to-blue-900 text-white py-10 px-6 md:px-0 shadow-lg relative z-50 rounded-t-3xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0">
        
        {/* Quick Links */}
        <div className="w-full md:w-1/3 animate-fadeIn">
          <h3 className="text-xl font-bold mb-3 tracking-wide">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:underline hover:text-yellow-300 transition duration-200 font-medium">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:underline hover:text-yellow-300 transition duration-200 font-medium">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:underline hover:text-yellow-300 transition duration-200 font-medium">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div className="w-full md:w-1/3 animate-fadeIn text-center">
          <h3 className="text-xl font-bold mb-3 tracking-wide">Follow Us</h3>
          <div className="flex justify-center gap-6">
            <a href="https://facebook.com" className="group" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg className="h-7 w-7 hover:scale-110 transform transition duration-200 text-white group-hover:text-blue-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.325v21.35C0 23.4.6 24 1.325 24h21.35C23.4 24 24 23.4 24 22.675V1.325C24 .6 23.4 0 22.675 0zM12 24V12h-3v-4h3V6.3C12 3.4 13.5 2 16 2c1.5 0 2.8.1 3.2.2v3.7H18c-1.5 0-1.8.7-1.8 1.7V12h4l-.5 4h-3.5v12H12z"/>
              </svg>
            </a>
            <a href="https://twitter.com" className="group" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <svg className="h-7 w-7 hover:scale-110 transform transition duration-200 text-white group-hover:text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.56c-.883.39-1.83.65-2.825.77a4.92 4.92 0 0 0 2.163-2.724 9.86 9.86 0 0 1-3.127 1.2A4.92 4.92 0 0 0 16.616 3c-2.726 0-4.93 2.204-4.93 4.92 0 .39.045.765.126 1.126A13.975 13.975 0 0 1 1.67 3.149a4.922 4.922 0 0 0 1.524 6.575c-.883-.027-1.713-.27-2.438-.675v.067c0 2.375 1.688 4.354 3.926 4.8a4.935 4.935 0 0 1-2.227.085c.63 1.953 2.448 3.374 4.6 3.414A9.86 9.86 0 0 1 0 19.54a13.93 13.93 0 0 0 7.548 2.212c9.056 0 14.006-7.496 14.006-13.986 0-.213-.005-.425-.014-.636A10.002 10 .002 0 0 0 24 4.56z"/>
              </svg>
            </a>
            <a href="https://instagram.com" className="group" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg className="h-7 w-7 hover:scale-110 transform transition duration-200 text-white group-hover:text-pink-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.207 0 3.593.012 4.85.07 1.16.058 1.96.247 2.415.52.56.31 1.01.73 1.32 1.32.27.455.46 1.255.52 2.415.058 1.257.07 1.643.07 4.85s-.012 3.593-.07 4.85c-.058 1.16-.247 1.96-.52 2.415-.31.56-.73 1.01-1.32 1.32-.455.27-1.255.46-2.415.52-1.257.058-1.643.07-4.85.07s-3.593-.012-4.85-.07c-1.16-.058-1.96-.247-2.415-.52-.56-.31-1.01-.73-1.32-1.32-.27-.455-.46-1.255-.52-2.415C2.175 15.593 2.163 15.207 2.163 12s.012-3.593.07-4.85c.058-1.16.247-1.96.52-2.415.31-.56.73-1.01 1.32-1.32.455-.27 1.255-.46 2.415-.52C8.407 2.175 8.793 2.163 12 2.163zm0-2.163C8.741 0 8.333.012 7.05.07 5.73.13 4.67.4 3.83.78 2.9 1.16 2.16 1.9 1.48 2.58.8 3.26.06 4.01.06 6.29c0 2.28.012 2.69.06 4.01.08 1.3.42 2.44 1.12 3.24.68.68 1.64 1.02 2.84 1.12 1.3.08 1.69.06 4.01.06 2.28 0 2.69-.012 4.01-.06 1.3-.08 2.44-.42 3.24-1.12.68-.68 1.02-1.64 1.12-2.84.08-1.3.06-1.69.06-4.01 0-2.28-.012-2.69-.06-4.01-.08-1.3-.42-2.44-1.12-3.24-.68-.68-1.64-1.02-2.84-1.12C15.69.012 15.28 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm5.5-10.162a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full md:w-1/3 flex flex-col md:flex-row md:items-center md:justify-end animate-fadeIn text-center md:text-right">
          <p className="text-sm opacity-80">&copy; 2024 Your Company Name. All rights reserved.</p>
        </div>
      </div>
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white bg-opacity-10 pointer-events-none rounded-t-3xl"></div>
    </footer>
  );
};

export default Footer;
