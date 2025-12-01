// src/components/Header.js
import React, { useState } from "react";

const ContactOptions = () => (
  <div className="absolute right-0 mt-2 w-40 sm:w-48 bg-white rounded-lg shadow-xl py-2 z-10 text-sm sm:text-base">
    <a
      href="tel:+917488976235"
      className="block px-3 py-2 text-gray-800 hover:bg-gray-100"
    >
      📞 Call Now
    </a>
    <a
      href="mailto:contact@bharatbandhu.com"
      className="block px-3 py-2 text-gray-800 hover:bg-gray-100"
    >
      📧 Send Email
    </a>
  </div>
);

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const whatsappNumber = "917488976235";
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to book a consultation at Bharat Bandhu Homoeo Clinic."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center">

        {/* Logo – auto scales for smartwatch */}
        <a
          href="/"
          className="text-lg sm:text-2xl font-bold text-green-700 hover:text-green-900 transition duration-300 truncate max-w-[130px] sm:max-w-none"
        >
          Bharat Bandhu Clinic
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-600 hover:text-green-700 font-medium transition duration-300"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4 relative">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition duration-300 shadow-lg flex items-center space-x-2"
          >
            <span>💬 WhatsApp Book</span>
          </a>

          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full hover:bg-gray-200 transition duration-300 shadow-inner flex items-center"
            >
              Options ▼
            </button>

            {isDropdownOpen && <ContactOptions />}
          </div>
        </div>

        {/* Mobile Menu Button (Smartwatch friendly) */}
        <button
          className="md:hidden p-1 sm:p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m0 6H4"
            />
          </svg>
        </button>
      </div>

      {/* Mobile / Smartwatch Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg py-4 px-4 space-y-3 text-sm">

          {/* Navigation Links */}
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-gray-700 font-medium hover:text-green-700"
            >
              {item.name}
            </a>
          ))}

          <div className="border-t pt-3 space-y-2">

            {/* WhatsApp Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-3 py-2 rounded-full text-center block text-xs sm:text-sm"
            >
              💬 WhatsApp Book
            </a>

            {/* Call */}
            <a href="tel:+917488976235" className="block text-gray-800 text-xs sm:text-base">
              📞 Call Now
            </a>

            {/* Email */}
            <a
              href="mailto:contact@bharatbandhu.com"
              className="block text-gray-800 text-xs sm:text-base"
            >
              📧 Send Email
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
