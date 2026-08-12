import React from 'react';
import { RecentRoute, FavoriteStation } from '../types';
import { METRO_LINES } from '../data/metroData';
import { ArrowRight, Home as HomeIcon, Briefcase, Train, Plus, Navigation, ArrowUpDown, X } from 'lucide-react';
import { NetworkMetricsData } from '../utils/stationSyncService';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';
import { getStationColorInfo } from '../utils/stationColorUtils';

interface HomeDashboardProps {
  fromStation: string;
  toStation: string;
  setFromStation: (station: string) => void;
  setToStation: (station: string) => void;
  onSwapStations: () => void;
  onOpenSearch: (type: 'from' | 'to') => void;
  onFindRoute: () => void;
  recentRoutes: RecentRoute[];
  favorites: FavoriteStation[];
  onSelectRecentRoute: (route: RecentRoute) => void;
  onSelectFavorite: (favorite: FavoriteStation) => void;
  onAddFavorite: () => void;
  networkMetrics?: NetworkMetricsData | null;
  language?: Language;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  fromStation,
  toStation,
  setFromStation,
  setToStation,
  onSwapStations,
  onOpenSearch,
  onFindRoute,
  recentRoutes,
  favorites,
  onSelectRecentRoute,
  onSelectFavorite,
  onAddFavorite,
  networkMetrics,
  language = 'English',
}) => {
  return (
    <main className="w-full max-w-2xl lg:max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-28 sm:pb-32">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start space-y-5 lg:space-y-0">
        
        {/* Left Column on PC: Search & Title */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          {/* Header Title */}
          <div>
            <h1 className="font-nav-title-mobile text-nav-title-mobile text-on-surface font-extrabold tracking-tight mb-1">
              {t('whereTo', language)}
            </h1>
            <p className="font-body-sm text-body-sm text-secondary dark:text-on-surface-variant font-medium">
              {t('findYourRoute', language)}
            </p>
          </div>

          {/* Search Route Input Box */}
          <section>
            <div className="bg-surface-container-lowest dark:bg-surface-container-low rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.03)] border border-[#E5E5E7] dark:border-outline-variant p-3.5 sm:p-4 relative transition-all hover:shadow-md">
              
              {/* FROM Input Pill */}
              <div 
                onClick={() => onOpenSearch('from')}
                className="flex items-center bg-[#E5E5E7] dark:bg-surface-container-high rounded-full px-4 h-[48px] mb-3 group focus-within:ring-2 focus-within:ring-primary/40 cursor-pointer transition-all hover:bg-[#dcdce0] dark:hover:bg-surface-container-highest"
              >
                <div className="w-3 h-3 rounded-full border-2 border-black dark:border-black mr-3 flex-shrink-0 group-hover:border-black"></div>
                <div className="flex-1 overflow-hidden">
                  <span className={`block font-body-lg text-body-lg uppercase font-bold truncate text-black dark:text-black`}>
                    {fromStation ? getStationName(fromStation, language) : t('fromStation', language)}
                  </span>
                </div>
                {fromStation && (
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFromStation('');
                    }}
                    className="text-black dark:text-black hover:opacity-80 p-1 rounded-full flex items-center justify-center cursor-pointer transition-opacity"
                  >
                    <X className="w-4 h-4 text-black dark:text-black stroke-[2.2]" />
                  </button>
                )}
              </div>

              {/* Swap Button Floating Icon */}
              <button 
                type="button"
                onClick={onSwapStations}
                aria-label="Swap Stations"
                className="absolute left-[24px] sm:left-[28px] top-[48px] sm:top-[50px] z-10 w-6 h-6 bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-full p-0 flex items-center justify-center shadow-md hover:shadow-lg ring-2 ring-sky-400 dark:ring-sky-400 active:scale-90 transition-all cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-white stroke-[2.2]" />
              </button>

              {/* TO Input Pill */}
              <div 
                onClick={() => onOpenSearch('to')}
                className="flex items-center bg-[#E5E5E7] dark:bg-surface-container-high rounded-full px-4 h-[48px] group focus-within:ring-2 focus-within:ring-primary/40 cursor-pointer transition-all hover:bg-[#dcdce0] dark:hover:bg-surface-container-highest"
              >
                <div className="w-3 h-3 rounded-full bg-black dark:bg-black mr-3 flex-shrink-0 shadow-sm"></div>
                <div className="flex-1 overflow-hidden">
                  <span className={`block font-body-lg text-body-lg uppercase font-bold truncate text-black dark:text-black`}>
                    {toStation ? getStationName(toStation, language) : t('toStation', language)}
                  </span>
                </div>
                {toStation && (
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setToStation('');
                    }}
                    className="text-black dark:text-black hover:opacity-80 p-1 rounded-full flex items-center justify-center cursor-pointer transition-opacity"
                  >
                    <X className="w-4 h-4 text-black dark:text-black stroke-[2.2]" />
                  </button>
                )}
              </div>

              {/* Action Button */}
              <button 
                type="button"
                onClick={onFindRoute}
                className="w-full mt-3.5 h-[48px] bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white font-headline text-[16px] sm:text-[17px] tracking-wide font-bold rounded-full shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Navigation className="w-5 h-5 fill-current" />
                {t('findRoute', language)}
              </button>
            </div>
          </section>
        </div>

        {/* Right Column on PC: Recent Routes & Favourites */}
        <div className="lg:col-span-7 space-y-6">
          {/* Recent Routes */}
          <section>
            <h2 className="font-headline text-[20px] text-on-surface font-bold mb-3 px-1">
              {t('recentRoutes', language)}
            </h2>
            <div className="flex flex-col gap-3">
              {recentRoutes.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 text-center text-xs text-gray-500 dark:text-gray-400">
                  {language === 'Hindi' ? 'अभी कोई हाल का रूट नहीं है। स्टेशन चुनकर खोजें।' : 'No recent searches yet. Select stations above to plan your route.'}
                </div>
              ) : (
                recentRoutes.map((route) => {
                  const lineInfo = METRO_LINES[route.primaryLine] || METRO_LINES.Yellow;
                  return (
                    <div 
                      key={route.id}
                      onClick={() => onSelectRecentRoute(route)}
                      className="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl border border-[#E5E5E7] dark:border-outline-variant/60 overflow-hidden flex items-center h-[76px] shadow-sm active:scale-[0.98] transition-all cursor-pointer hover:border-primary/40 hover:shadow-md group"
                    >
                      {/* Colored Line Bar Accent */}
                      <div 
                        className="w-1.5 h-full flex-shrink-0" 
                        style={{ backgroundColor: lineInfo.color }}
                      />

                      <div className="flex-1 py-3 px-4 flex justify-between items-center">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="font-body-lg text-body-lg font-bold text-on-surface">
                              {getStationName(route.from, language)}
                            </span>
                            <ArrowRight className="w-4 h-4 text-secondary flex-shrink-0" />
                            <span className="font-body-lg text-body-lg font-bold text-on-surface">
                              {getStationName(route.to, language)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 mt-1">
                            <span 
                              className={`px-2 py-[2px] text-[10px] font-bold rounded-full uppercase tracking-wider ${lineInfo.bgClass} ${lineInfo.textClass}`}
                            >
                              {getLineName(route.primaryLine, language)}
                            </span>
                            <span className="font-body-sm text-body-sm text-secondary font-medium">
                              {route.durationMins} min
                            </span>
                            {route.fare && (
                              <span className="font-body-sm text-body-sm text-secondary/70">
                                • ₹{route.fare}
                              </span>
                            )}
                          </div>
                        </div>

                        <button className="w-10 h-10 rounded-full bg-surface-container dark:bg-surface-container-high flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined text-[20px]">directions</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Favourites */}
          <section>
            <h2 className="font-headline text-[20px] text-on-surface font-bold mb-3 px-1">
              {t('favoriteStations', language)}
            </h2>
            <div className="flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-4 pb-2 pt-1">
              {favorites.map((fav) => {
                const stationName = fav.stationName || fav.name;
                const colorInfo = getStationColorInfo(stationName);

                return (
                  <div 
                    key={fav.id}
                    onClick={() => onSelectFavorite(fav)}
                    className="flex flex-col items-center gap-1.5 w-[70px] sm:w-[76px] flex-shrink-0 active:opacity-70 transition-opacity cursor-pointer group"
                  >
                    <div className="relative">
                      {fav.hasBadge && (
                        <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-600 rounded-full border-2 border-white dark:border-gray-900 z-10 shadow-sm animate-pulse" />
                      )}
                      <div 
                        style={colorInfo.bgStyle}
                        className="w-14 h-14 rounded-full flex items-center justify-center shadow-md border-2 border-white/90 dark:border-gray-800/90 group-hover:scale-105 transition-transform relative"
                      >
                        <Train className={`w-7 h-7 stroke-[2.2] ${colorInfo.textClass}`} />

                        {fav.iconName === 'home' && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-white dark:bg-gray-900 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-xs text-blue-600 dark:text-blue-400">
                            <HomeIcon className="w-3 h-3 fill-current" />
                          </div>
                        )}
                        {fav.iconName === 'work' && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-white dark:bg-gray-900 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-xs text-purple-600 dark:text-purple-400">
                            <Briefcase className="w-3 h-3 fill-current" />
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="font-label-caps text-[11px] font-semibold text-on-surface whitespace-nowrap overflow-hidden text-ellipsis w-full text-center">
                      {getStationName(fav.name, language)}
                    </span>
                  </div>
                );
              })}

              {/* Add New Favourite Button */}
              <div 
                onClick={onAddFavorite}
                className="flex flex-col items-center gap-1.5 w-[70px] sm:w-[76px] flex-shrink-0 active:opacity-70 transition-opacity cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-950/50 border-2 border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shadow-xs">
                  <Plus className="w-6 h-6 stroke-[2.5]" />
                </div>
                <span className="font-label-caps text-[11px] font-bold text-blue-600 dark:text-blue-400 text-center leading-tight">
                  {t('addFavorite', language)}
                </span>
              </div>
            </div>
          </section>
        </div>

      </div>

      {/* Bottom spacer to prevent overlap with floating navigation bar */}
      <div className="h-10 w-full" aria-hidden="true" />
    </main>
  );
};
