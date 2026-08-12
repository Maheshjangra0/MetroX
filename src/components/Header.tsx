import React, { useState } from 'react';
import { Train, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../pwa';
import { PWAInstallModal } from './PWAInstallModal';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'MetroX' }) => {
  return (
    <header className="bg-white/90 dark:bg-[#12141C]/90 flex flex-col w-full px-4 py-2.5 sm:py-3 sticky top-0 z-40 border-b border-gray-200/80 dark:border-gray-800/80 backdrop-blur-xl shadow-2xs">
      <div className="flex items-center justify-center w-full max-w-2xl lg:max-w-5xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-sky-500 p-0.5 shadow-md shadow-blue-500/20 text-white shrink-0 overflow-hidden flex items-center justify-center">
            <img src="/favicon.svg" alt="MetroX Logo" className="w-full h-full object-cover rounded-[10px]" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight font-['Plus_Jakarta_Sans',sans-serif] flex items-center">
            {title === 'MetroX' ? (
              <>
                <span className="text-gray-900 dark:text-white font-black">Metro</span>
                <span className="text-blue-600 dark:text-blue-400 font-black">X</span>
              </>
            ) : (
              <span className="text-gray-900 dark:text-white font-black">{title}</span>
            )}
          </h1>
        </div>
      </div>
    </header>
  );
};




