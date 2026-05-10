import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#F5F2ED] py-4 border-t border-[#D4A373]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row justify-between items-center">
          <p className="text-xs text-[#2C2C2C] font-cinzel tracking-wider">
            2026 Oasis Studio
          </p>
          <a 
            href="https://nytrill.com" 
            className="text-xs text-[#D4A373] font-cinzel tracking-wider hover:opacity-80 transition-opacity"
            target="_blank"
            rel="noopener noreferrer"
          >
            Nytrill Studio
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
