import React from 'react';
import { Home, Train, Heart, Settings } from 'lucide-react';
import { ActiveTab } from '../types';
import { Language, t } from '../utils/i18n';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  language?: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab, language = 'English' }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4 pointer-events-none">
      <nav className="pointer-events-auto max-w-md mx-auto flex justify-around items-center px-2 py-1.5 bg-white/60 dark:bg-black/50 backdrop-blur-2xl backdrop-saturate-180 border border-white/50 dark:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-3xl transition-all duration-300">
        {/* Home */}
        <button 
          onClick={() => onSelectTab('home')}
          className={`flex-1 h-12 flex flex-col items-center justify-center py-1 px-2 rounded-2xl active:scale-95 transition-all duration-200 cursor-pointer ${
            activeTab === 'home' 
              ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-500/15 dark:bg-blue-400/20 backdrop-blur-md shadow-xs scale-[1.02]' 
              : 'text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/40 dark:hover:bg-white/10'
          }`}
        >
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          </div>
          <span className="text-[11px] mt-1 tracking-tight font-medium leading-none text-center block truncate w-full h-3.5 flex items-center justify-center">{t('home', language)}</span>
        </button>

        {/* Routes */}
        <button 
          onClick={() => onSelectTab('routes')}
          className={`flex-1 h-12 flex flex-col items-center justify-center py-1 px-2 rounded-2xl active:scale-95 transition-all duration-200 cursor-pointer ${
            activeTab === 'routes' 
              ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-500/15 dark:bg-blue-400/20 backdrop-blur-md shadow-xs scale-[1.02]' 
              : 'text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/40 dark:hover:bg-white/10'
          }`}
        >
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            <Train className={`w-5 h-5 ${activeTab === 'routes' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          </div>
          <span className="text-[11px] mt-1 tracking-tight font-medium leading-none text-center block truncate w-full h-3.5 flex items-center justify-center">{t('routes', language)}</span>
        </button>

        {/* Favorites */}
        <button 
          onClick={() => onSelectTab('favorites')}
          className={`flex-1 h-12 flex flex-col items-center justify-center py-1 px-2 rounded-2xl active:scale-95 transition-all duration-200 cursor-pointer ${
            activeTab === 'favorites' 
              ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-500/15 dark:bg-blue-400/20 backdrop-blur-md shadow-xs scale-[1.02]' 
              : 'text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/40 dark:hover:bg-white/10'
          }`}
        >
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            <Heart className={`w-5 h-5 ${activeTab === 'favorites' ? 'fill-blue-600 dark:fill-blue-400 stroke-[2.5]' : 'stroke-2'}`} />
          </div>
          <span className="text-[11px] mt-1 tracking-tight font-medium leading-none text-center block truncate w-full h-3.5 flex items-center justify-center">{t('favorites', language)}</span>
        </button>

        {/* Settings */}
        <button 
          onClick={() => onSelectTab('settings')}
          className={`flex-1 h-12 flex flex-col items-center justify-center py-1 px-2 rounded-2xl active:scale-95 transition-all duration-200 cursor-pointer ${
            activeTab === 'settings' 
              ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-500/15 dark:bg-blue-400/20 backdrop-blur-md shadow-xs scale-[1.02]' 
              : 'text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/40 dark:hover:bg-white/10'
          }`}
        >
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            <Settings className={`w-5 h-5 ${activeTab === 'settings' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          </div>
          <span className="text-[11px] mt-1 tracking-tight font-medium leading-none text-center block truncate w-full h-3.5 flex items-center justify-center">{t('settings', language)}</span>
        </button>
      </nav>
    </div>
  );
};
