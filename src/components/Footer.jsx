// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-8 mb-8">
          
          {/* Clinic Name and Mission */}
          <div className="mb-6 md:mb-0">
            <h4 className="text-3xl font-bold text-green-400">Hameopathy Clinic</h4>
            <p className="text-sm text-gray-400 mt-2">
              Committed to gentle, effective, and lasting health solutions.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-6">
            <a href="#home" className="hover:text-green-400 transition duration-200">Home</a>
            <a href="#services" className="hover:text-green-400 transition duration-200">Services</a>
            <a href="#about" className="hover:text-green-400 transition duration-200">About</a>
            <a href="#contact" className="hover:text-green-400 transition duration-200">Contact</a>
          </div>
        </div>

        {/* Copyright and Social Media */}
        <div className="flex justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hameopathy Clinic. All rights reserved.</p>
          
          <div className="flex space-x-4">
            {/* Social Icons Placeholder */}
            <a href="https://www.facebook.com/sachin.singh.910701" className="hover:text-green-400 transition duration-200">FB</a>
            <a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=6fg8zfo" className="hover:text-green-400 transition duration-200">Insta</a>
            <a href="https://youtube.com/@clinicalapproach149?si=2Z3BgBSTJ7UQA5YM " className="hover:text-green-400 transition duration-200">Youtube</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;