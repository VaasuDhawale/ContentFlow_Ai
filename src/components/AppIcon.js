import React from 'react';

const AppIcon = () => (
    <div className="flex items-center gap-3">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="8" fill="url(#icon-gradient)"/>
            <path d="M12 13H28V15H12V13Z" fill="white"/>
            <path d="M12 18H28V20H12V18Z" fill="white"/>
            <path d="M12 23H20V25H12V23Z" fill="white"/>
            <path d="M23 24.5L25.5 22L28 24.5L25.5 27L23 24.5Z" fill="#C4B5FD"/>
            <defs>
                <linearGradient id="icon-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4F46E5"/>
                    <stop offset="1" stopColor="#818CF8"/>
                </linearGradient>
            </defs>
        </svg>
        <span className="text-2xl font-bold">ContentFlow AI</span>
    </div>
);

export default AppIcon;
