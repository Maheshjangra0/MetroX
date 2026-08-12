import React, { useState } from 'react';
import { METRO_LINES, DELHI_STATIONS, METRO_LINE_SEQUENCES, METRO_BRANCHES } from '../data/metroData';
import { MetroLineId, FavoriteStation } from '../types';
import { Train, ArrowRight, MapPin, Search, Info, Star } from 'lucide-react';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';

interface LineExplorerProps {
  onSelectStationForRoute: (stationName: string, target: 'from' | 'to') => void;
  onOpenStationDetail?: (stationName: string) => void;
  favorites?: FavoriteStation[];
  onToggleFavorite?: (stationName: string) => void;
  language?: Language;
}

export const LineExplorer: React.FC<LineExplorerProps> = ({
  onSelectStationForRoute,
  onOpenStationDetail,
  favorites = [],
  onToggleFavorite,
  language = 'English',
}) => {
  const [activeLine, setActiveLine] = useState<MetroLineId>('Yellow');

  const lineInfo = METRO_LINES[activeLine];
  
  // Calculate stations sequentially in series order
  const lineSeq = METRO_LINE_SEQUENCES[activeLine] || [];
  const seqStations = lineSeq.map(stName => 
    DELHI_STATIONS.find(s => s.name.toLowerCase() === stName.toLowerCase()) || { id: stName, name: stName, lines: [activeLine] }
  );
  
  // Include branch line stations if available
  const branchInfo = METRO_BRANCHES.find(b => b.line === activeLine);
  if (branchInfo) {
    branchInfo.stations.forEach(stName => {
      if (!seqStations.some(s => s.name.toLowerCase() === stName.toLowerCase())) {
        const found = DELHI_STATIONS.find(s => s.name.toLowerCase() === stName.toLowerCase());
        if (found) seqStations.push(found);
      }
    });
  }

  const stationsOnLine = seqStations.length > 0 ? seqStations : DELHI_STATIONS.filter(s => s.lines.includes(activeLine));

  return (
    <main className="w-full max-w-2xl lg:max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-28 sm:pb-32 space-y-4 sm:space-y-5">
      <div>
        <h1 className="font-nav-title-mobile text-nav-title-mobile text-on-surface font-extrabold tracking-tight mb-1">
          {t('delhiMetroLines', language)}
        </h1>
        <p className="font-body-sm text-body-sm text-secondary font-medium">
          {t('exploreStations', language)}
        </p>
      </div>

      {/* Horizontal Line Select Pills */}
      <div className="flex gap-2 overflow-x-auto lg:flex-wrap no-scrollbar pb-3 pt-1">
        {Object.keys(METRO_LINES).map((lineKey) => {
          const lInfo = METRO_LINES[lineKey as MetroLineId];
          const isActive = activeLine === lineKey;
          return (
            <button
              key={lineKey}
              onClick={() => setActiveLine(lineKey as MetroLineId)}
              className={`px-4 py-2 rounded-full font-bold text-xs flex items-center gap-2 transition-all shrink-0 cursor-pointer ${
                isActive
                  ? `${lInfo.bgClass} ${lInfo.textClass} shadow-md scale-105 ring-2 ring-primary/30`
                  : 'bg-surface-container-lowest dark:bg-surface-container border border-outline-variant/60 text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: lInfo.color }} />
              {getLineName(lInfo.name, language)}
            </button>
          );
        })}
      </div>

      {/* Active Line Card Overview */}
      <div className="bg-surface-container-lowest dark:bg-surface-container-low rounded-xl border border-outline-variant/60 p-5 shadow-xs mb-6 mt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${lineInfo.bgClass}`} />
            <h2 className="text-xl font-extrabold text-on-surface">{getLineName(lineInfo.name, language)}</h2>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-surface-variant text-on-surface-variant">
            {stationsOnLine.length} {t('stations', language)}
          </span>
        </div>
      </div>

      {/* Stations List on Selected Line */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider px-1">
          {t('stations', language)} ({getLineName(lineInfo.name, language)})
        </h3>

        <div className="flex flex-col bg-surface-container-lowest dark:bg-surface-container-low rounded-xl border border-outline-variant/60 divide-y divide-outline-variant/30 overflow-hidden shadow-xs">
          {stationsOnLine.map((station, index) => {
            const isFav = favorites.some((f) => f.stationName.toLowerCase() === station.name.toLowerCase());
            return (
              <div
                key={`${station.id}_${index}`}
                className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container-low/60 transition-colors group"
              >
                {/* Station Details */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <span className="w-6 h-6 rounded-full bg-surface-container dark:bg-surface-container-high text-xs font-bold text-secondary flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                    {index + 1}
                  </span>
                  <div 
                    className="cursor-pointer min-w-0 flex-1"
                    onClick={() => onOpenStationDetail && onOpenStationDetail(station.name)}
                  >
                    <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors flex items-center gap-1.5 flex-wrap">
                      <span className="truncate">{getStationName(station.name, language)}</span>
                      <Info className="w-3.5 h-3.5 text-gray-400 opacity-60 group-hover:opacity-100 shrink-0" />
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {station.lines.map((lKey) => (
                        <span
                          key={lKey}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${METRO_LINES[lKey]?.bgClass} ${METRO_LINES[lKey]?.textClass}`}
                        >
                          {getLineName(lKey, language)}
                        </span>
                      ))}
                      {station.isInterchange && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          {t('interchange', language)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Set as FROM, TO or Favourite Star */}
                <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                  {onToggleFavorite && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(station.name);
                      }}
                      title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      className={`p-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
                        isFav
                          ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-500 border-amber-300 dark:border-amber-700'
                          : 'bg-surface-container dark:bg-surface-container-high text-secondary hover:text-amber-500 border-outline-variant/40'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectStationForRoute(station.name, 'from')}
                    className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer border border-blue-200 dark:border-blue-800/50"
                  >
                    {t('fromStation', language)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectStationForRoute(station.name, 'to')}
                    className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer border border-emerald-200 dark:border-emerald-800/50"
                  >
                    {t('toStation', language)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom spacer to prevent overlap with floating navigation bar */}
      <div className="h-10 w-full" aria-hidden="true" />
    </main>
  );
};
