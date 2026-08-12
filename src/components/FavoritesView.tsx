import React from 'react';
import { FavoriteStation } from '../types';
import { METRO_LINES } from '../data/metroData';
import { Home as HomeIcon, Briefcase, Train, Plus, Trash2, Navigation, Star } from 'lucide-react';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';
import { getStationColorInfo } from '../utils/stationColorUtils';

interface FavoritesViewProps {
  favorites: FavoriteStation[];
  onSelectFavorite: (favorite: FavoriteStation) => void;
  onAddFavorite: () => void;
  onRemoveFavorite: (id: string) => void;
  language?: Language;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favorites,
  onSelectFavorite,
  onAddFavorite,
  onRemoveFavorite,
  language = 'English',
}) => {
  return (
    <main className="w-full max-w-2xl lg:max-w-4xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-28 sm:pb-32 space-y-4 sm:space-y-5">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="font-nav-title-mobile text-nav-title-mobile text-on-surface font-extrabold tracking-tight mb-1">
            {t('favorites', language)}
          </h1>
          <p className="font-body-sm text-body-sm text-secondary font-medium">
            {t('favoriteStations', language)}
          </p>
        </div>

        <button
          onClick={onAddFavorite}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-bold text-xs shadow-md transition-all cursor-pointer active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4 text-white stroke-[2.5]" />
          <span className="text-white font-bold">{t('addFavorite', language)}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {favorites.map((fav) => {
          const stationName = fav.stationName || fav.name;
          const colorInfo = getStationColorInfo(stationName);

          return (
            <div
              key={fav.id}
              className="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl border border-outline-variant/60 p-4 shadow-xs flex items-center justify-between hover:border-primary/40 transition-all group"
            >
              <div
                onClick={() => onSelectFavorite(fav)}
                className="flex items-center gap-4 cursor-pointer flex-1 min-w-0"
              >
                <div className="relative shrink-0">
                  <div 
                    style={colorInfo.bgStyle}
                    className="w-12 h-12 rounded-full flex items-center justify-center shadow-md border-2 border-white/90 dark:border-gray-800/90 group-hover:scale-105 transition-transform relative"
                  >
                    <Train className={`w-6 h-6 stroke-[2.2] ${colorInfo.textClass}`} />

                    {fav.iconName === 'home' && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 bg-white dark:bg-gray-900 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-xs text-blue-600 dark:text-blue-400">
                        <HomeIcon className="w-2.5 h-2.5 fill-current" />
                      </div>
                    )}
                    {fav.iconName === 'work' && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 bg-white dark:bg-gray-900 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-xs text-purple-600 dark:text-purple-400">
                        <Briefcase className="w-2.5 h-2.5 fill-current" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-body-lg text-on-surface group-hover:text-primary transition-colors truncate">
                      {getStationName(fav.name, language)}
                    </h3>
                    {colorInfo.lines.length > 0 && (
                      <div className="flex gap-1 shrink-0">
                        {colorInfo.lines.map((lKey) => (
                          <span
                            key={lKey}
                            className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${METRO_LINES[lKey]?.bgClass} ${METRO_LINES[lKey]?.textClass}`}
                          >
                            {getLineName(lKey, language)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-secondary font-medium mt-0.5 truncate">
                    {t('stations', language)}: <span className="font-semibold text-on-surface">{getStationName(fav.stationName, language)}</span>
                  </p>
                </div>
              </div>

            <div className="flex items-center gap-2 shrink-0 ml-2">
              <button
                onClick={() => onSelectFavorite(fav)}
                className="p-2 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                title="Route to this station"
              >
                <Navigation className="w-4 h-4 fill-current" />
              </button>

              <button
                onClick={() => onRemoveFavorite(fav.id)}
                className="p-2 rounded-full text-secondary hover:text-error hover:bg-error-container/30 transition-colors cursor-pointer"
                title="Remove favourite"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}

        {favorites.length === 0 && (
          <div className="col-span-full py-12 px-6 rounded-2xl bg-white dark:bg-surface-container-low border-2 border-dashed border-gray-200 dark:border-outline-variant/60 text-center space-y-3.5 shadow-xs">
            <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto border border-blue-200 dark:border-blue-800">
              <Star className="w-7 h-7 fill-blue-500/20" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base">{t('noFavorites', language)}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
                Save your daily commute stations for quick 1-tap route planning.
              </p>
            </div>
            <button
              onClick={onAddFavorite}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4 text-white stroke-[2.5]" />
              <span className="text-white font-bold">{t('addFavorite', language)}</span>
            </button>
          </div>
        )}
      </div>

      {/* Bottom spacer to prevent overlap with floating navigation bar */}
      <div className="h-10 w-full" aria-hidden="true" />
    </main>
  );
};
