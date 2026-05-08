import React from 'react';

const Logo = ({ className = "h-10 w-auto" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" />
      <path
        d="M30 70C30 70 40 40 50 40C60 40 70 70 70 70"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="50" cy="25" r="8" fill="currentColor" />
      <path
        d="M20 50H25M75 50H80M50 75V80"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Logo;