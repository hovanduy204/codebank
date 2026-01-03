'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ZaloChatButtonProps {
  zaloUrl?: string;
}

export default function ZaloChatButton({ 
  zaloUrl = 'https://zalo.me/0342244132'
}: ZaloChatButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    // Mở Zalo chat trong tab mới
    window.open(zaloUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Tooltip */}
      {isHovered && (
        <div className="hidden sm:block absolute bottom-full right-0 mb-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-lg whitespace-nowrap animate-fadeIn">
          Chat với chúng tôi trên Zalo
          <div className="absolute top-full right-6 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
      
      {/* Chat Button */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-12 h-12 sm:w-14 sm:h-14 bg-[#0068FF] hover:bg-[#0052CC] rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center transform hover:scale-110 active:scale-95 animate-bounce-slow"
        aria-label="Chat với chúng tôi trên Zalo"
      >
        {/* Zalo Icon - Using Zalo image */}
        <Image
          src="/logos/zalo.png"
          alt="Zalo"
          width={24}
          height={24}
          className="sm:w-8 sm:h-8"
        />
        
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-[#0068FF] animate-ping opacity-20"></span>
        
        {/* Notification Badge */}
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
          <span className="w-2 h-2 bg-white rounded-full"></span>
        </span>
      </button>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-bounce-slow:hover {
          animation: none;
        }
      `}</style>
    </div>
  );
}

