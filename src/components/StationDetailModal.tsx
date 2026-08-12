import React, { useState } from 'react';
import { StationDetail, Landmark } from '../types';
import { getStationDetails, METRO_LINES } from '../data/metroData';
import { MiniStationMap } from './MiniStationMap';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';
import {
  X,
  MapPin,
  Train,
  ArrowRight,
  Star,
  CheckCircle2,
  XCircle,
  ParkingCircle,
  Phone,
  Footprints,
  Compass,
  Info,
  Building,
  Sparkles,
  Layers
} from 'lucide-react';

interface StationDetailModalProps {
  stationName: string | null;
  onClose: () => void;
  onSelectForRoute?: (stationName: string, target: 'from' | 'to') => void;
  onToggleFavorite?: (stationName: string) => void;
  isFavorite?: boolean;
  language?: Language;
}

export const StationDetailModal: React.FC<StationDetailModalProps> = ({
  stationName,
  onClose,
  onSelectForRoute,
  onToggleFavorite,
  isFavorite = false,
  language = 'English',
}) => {
  if (!stationName) return null;

  const station: StationDetail = getStationDetails(stationName);
  const [activeTab, setActiveTab] = useState<'map' | 'platforms' | 'facilities'>('map');
  const [highlightedLandmark, setHighlightedLandmark] = useState<Landmark | null>(
    station.landmarks[0] || null
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn">
      {/* Modal Card */}
      <div className="w-full max-w-3xl max-h-[90vh] bg-white dark:bg-[#1C1C1E] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100 dark:border-gray-800 text-gray-900 dark:text-white transition-colors duration-200">
        {/* Modal Header */}
        <div className="px-6 pt-5 pb-4 border-b border-gray-100 dark:border-gray-800/80 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {t('stationDetails', language)}
              </span>
              {station.isInterchange && (
                <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  {t('interchange', language)}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
              {getStationName(station.name, language)}
            </h2>

            {/* Line Badges */}
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {station.lines.map((lineId) => {
                const lineInfo = METRO_LINES[lineId];
                return (
                  <div
                    key={lineId}
                    className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm ${lineInfo.bgClass} ${lineInfo.textClass}`}
                  >
                    <Train className="w-3.5 h-3.5" />
                    <span>{getLineName(lineInfo.name, language)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Actions & Close */}
          <div className="flex items-center gap-2 shrink-0">
            {onToggleFavorite && (
              <button
                onClick={() => onToggleFavorite(station.name)}
                title={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
                className={`p-2.5 rounded-full transition ${
                  isFavorite
                    ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-500'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Star className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Route Buttons */}
          {onSelectForRoute && (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  onSelectForRoute(station.name, 'from');
                  onClose();
                }}
                className="py-2.5 px-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-blue-200 dark:border-blue-800/40 transition"
              >
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>{t('setOrigin', language)}</span>
              </button>
              <button
                onClick={() => {
                  onSelectForRoute(station.name, 'to');
                  onClose();
                }}
                className="py-2.5 px-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-emerald-200 dark:border-emerald-800/40 transition"
              >
                <ArrowRight className="w-4 h-4 text-emerald-500" />
                <span>{t('setDestination', language)}</span>
              </button>
            </div>
          )}

          {/* Section 1: MINI INTERACTIVE MAP COMPONENT */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-500" />
                <h3 className="font-bold text-base text-gray-900 dark:text-white">
                  Location & City Landmarks Map
                </h3>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Interactive Map • Touch/Drag to Pan
              </span>
            </div>

            {/* Embedded Interactive Map */}
            <MiniStationMap
              station={station}
              selectedLandmark={highlightedLandmark}
              onSelectLandmark={(lm) => setHighlightedLandmark(lm)}
            />
          </div>

          {/* Tab Navigation for Detailed Info */}
          <div className="border-b border-gray-200 dark:border-gray-800 flex gap-6 pt-2">
            <button
              onClick={() => setActiveTab('map')}
              className={`pb-2.5 font-semibold text-sm transition relative ${
                activeTab === 'map'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Nearby Landmarks ({station.landmarks.length})
              {activeTab === 'map' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('platforms')}
              className={`pb-2.5 font-semibold text-sm transition relative ${
                activeTab === 'platforms'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Platforms & Train Directions
              {activeTab === 'platforms' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('facilities')}
              className={`pb-2.5 font-semibold text-sm transition relative ${
                activeTab === 'facilities'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Facilities & Accessibility
              {activeTab === 'facilities' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
              )}
            </button>
          </div>

          {/* TAB CONTENT: Nearby Landmarks List */}
          {activeTab === 'map' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {station.landmarks.map((lm) => {
                const isSelected = highlightedLandmark?.id === lm.id;
                return (
                  <div
                    key={lm.id}
                    onClick={() => setHighlightedLandmark(lm)}
                    className={`p-3.5 rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/80 dark:bg-blue-950/30 border-blue-500 dark:border-blue-500/50 shadow-sm'
                        : 'bg-gray-50 dark:bg-[#25282E] border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white">{lm.name}</h4>
                      <span className="px-2 py-0.5 text-[10px] rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium shrink-0">
                        {lm.category}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                      {lm.description}
                    </p>

                    <div className="flex items-center justify-between mt-3 text-xs text-blue-600 dark:text-blue-400 font-medium">
                      <span className="flex items-center gap-1">
                        <Footprints className="w-3.5 h-3.5" />
                        {lm.distanceText} • {lm.walkMins} mins walk
                      </span>
                      <span className="text-gray-400 text-[11px]">{lm.direction}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB CONTENT: Platforms */}
          {activeTab === 'platforms' && (
            <div className="space-y-3">
              {station.platforms.map((plat) => {
                const lineInfo = METRO_LINES[plat.line];
                return (
                  <div
                    key={`${plat.line}_${plat.number}`}
                    className="p-4 rounded-2xl bg-gray-50 dark:bg-[#25282E] border border-gray-100 dark:border-gray-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm shadow-sm ${lineInfo.bgClass} ${lineInfo.textClass}`}
                      >
                        P{plat.number}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-gray-400">
                          {getLineName(lineInfo.name, language)} Platform {plat.number}
                        </div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white mt-0.5">
                          Towards {getStationName(plat.destination, language)}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full font-medium">
                      {t('activeTrainServices', language)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB CONTENT: Facilities */}
          {activeTab === 'facilities' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {station.facilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-3 rounded-2xl bg-gray-50 dark:bg-[#25282E] border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center justify-center gap-1.5"
                  >
                    {fac.available ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-gray-400" />
                    )}
                    <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                      {fac.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Station Info Summary */}
              <div className="p-4 rounded-2xl bg-gray-50 dark:bg-[#25282E] border border-gray-100 dark:border-gray-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <ParkingCircle className="w-4 h-4 text-blue-500 shrink-0" />
                  <div>
                    <span className="text-gray-400 block">Vehicle Parking</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      {station.parkingAvailable ? 'Available (Paid)' : 'Not Available'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-purple-500 shrink-0" />
                  <div>
                    <span className="text-gray-400 block">Entry / Exit Gates</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      {station.gateCount} Gates
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <span className="text-gray-400 block">Station Helpline</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      {station.contactNumber}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
