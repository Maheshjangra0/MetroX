import React, { useState, useMemo } from 'react';
import { DELHI_STATIONS, METRO_LINES, RECENT_SEARCHES_DEFAULT, SUGGESTED_STATIONS } from '../data/metroData';
import { Station, MetroLineId } from '../types';
import { Search, X, Clock, MapPin, ArrowUpRight, Info, Mic, MicOff } from 'lucide-react';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';
import { audioService } from '../utils/audioService';

interface StationSearchModalProps {
  mode: 'from' | 'to' | 'favorite';
  currentValue?: string;
  onSelectStation: (stationName: string) => void;
  onClose: () => void;
  onOpenStationDetail?: (stationName: string) => void;
  language?: Language;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const StationSearchModal: React.FC<StationSearchModalProps> = ({
  mode,
  currentValue = '',
  onSelectStation,
  onClose,
  onOpenStationDetail,
  language = 'English',
}) => {
  const [searchTerm, setSearchTerm] = useState(currentValue);
  const [selectedLineFilter, setSelectedLineFilter] = useState<MetroLineId | 'ALL'>('ALL');
  const [recentSearches, setRecentSearches] = useState<string[]>(RECENT_SEARCHES_DEFAULT);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    audioService.listenForVoiceInput(
      (text) => {
        setSearchTerm(text);
        setIsListening(false);
      },
      (err) => {
        console.warn('Voice input error:', err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  // Filter stations by query and metro line with normalized text matching (English and Hindi)
  const filteredStations = useMemo(() => {
    const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const normSearch = normalize(searchTerm);

    const list = DELHI_STATIONS.filter((station) => {
      const normEng = normalize(station.name);
      const hindiName = getStationName(station.name, 'Hindi');
      const matchesSearch = !normSearch ||
        normEng.includes(normSearch) ||
        station.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hindiName.includes(searchTerm);

      const matchesLine = selectedLineFilter === 'ALL' || station.lines.includes(selectedLineFilter as MetroLineId);
      const matchesLetter = !activeLetter || station.name.toUpperCase().startsWith(activeLetter);
      return matchesSearch && matchesLine && matchesLetter;
    });

    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [searchTerm, selectedLineFilter, activeLetter]);

  const handleClearSearch = () => {
    setSearchTerm('');
    setActiveLetter(null);
  };

  const handleClearRecents = () => {
    setRecentSearches([]);
  };

  const handleChooseStation = (name: string) => {
    if (!recentSearches.includes(name)) {
      setRecentSearches(prev => [name, ...prev.slice(0, 4)]);
    }
    onSelectStation(name);
  };

  const getPipBgClass = (lines: MetroLineId[]) => {
    const primaryLine = lines[0];
    switch (primaryLine) {
      case 'Yellow': return 'bg-amber-400';
      case 'Blue': return 'bg-blue-600';
      case 'Violet': return 'bg-purple-600';
      case 'Red': return 'bg-red-600';
      case 'Magenta': return 'bg-pink-600';
      case 'Pink': return 'bg-pink-400';
      case 'Green': return 'bg-emerald-600';
      case 'Orange': return 'bg-orange-500';
      default: return 'bg-primary';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white dark:bg-[#121418] text-gray-900 dark:text-white flex flex-col h-screen w-screen overflow-hidden animate-in fade-in duration-150">
      {/* Search Header Bar */}
      <header className="w-full px-4 pt-4 pb-3 bg-white dark:bg-[#1A1D24] border-b border-gray-200 dark:border-gray-800 flex items-center gap-3 shrink-0 shadow-xs z-50">
        <div className="flex-1 relative flex items-center">
          <Search className="w-5 h-5 absolute left-3.5 text-gray-400 dark:text-gray-500" />
          <input
            autoFocus
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (activeLetter) setActiveLetter(null);
            }}
            placeholder={mode === 'from' ? t('searchOrigin', language) : mode === 'to' ? t('searchDest', language) : t('searchStationPlaceholder', language)}
            className="w-full h-11 bg-gray-100 dark:bg-[#252831] rounded-2xl pl-11 pr-20 border border-gray-200 dark:border-gray-700/80 text-sm font-semibold text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-blue-500/50 transition"
          />
          <div className="absolute right-3 flex items-center gap-1">
            {searchTerm && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-gray-400 hover:text-gray-700 dark:hover:text-white p-1 rounded-full active:scale-95 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={handleVoiceSearch}
              title={isListening ? 'Listening... Click to stop' : t('voiceSearch', language)}
              className={`p-1.5 rounded-full transition cursor-pointer ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-500/30'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-blue-600 dark:text-blue-400 font-bold text-sm hover:opacity-80 px-1 cursor-pointer shrink-0"
        >
          {t('cancel', language)}
        </button>
      </header>

      {/* Line Filter Pills */}
      <div className="px-4 py-2 bg-gray-50 dark:bg-[#16181F] border-b border-gray-200 dark:border-gray-800 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
        <button
          onClick={() => {
            setSelectedLineFilter('ALL');
            setActiveLetter(null);
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap cursor-pointer ${
            selectedLineFilter === 'ALL'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700'
          }`}
        >
          {t('allLines', language)} ({DELHI_STATIONS.length})
        </button>
        {Object.keys(METRO_LINES).map((lineKey) => {
          const line = METRO_LINES[lineKey as MetroLineId];
          const isSelected = selectedLineFilter === lineKey;
          return (
            <button
              key={lineKey}
              onClick={() => {
                setSelectedLineFilter(lineKey as MetroLineId);
                setActiveLetter(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? `${line.bgClass} ${line.textClass} ring-2 ring-blue-500/40 shadow-xs`
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full border border-black/20" style={{ backgroundColor: line.color }} />
              {getLineName(line.name, language)}
            </button>
          );
        })}
      </div>

      {/* Main Search Results Area & Alphabet Scroller */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative w-full flex bg-white dark:bg-[#121418]">
        {/* Left Content Column */}
        <div className="flex-1 pb-16">
          
          {/* Active Alphabet Filter Banner if selected */}
          {activeLetter && (
            <div className="px-4 py-2 bg-blue-50 dark:bg-blue-950/40 flex justify-between items-center text-blue-600 dark:text-blue-400 text-xs font-bold border-b border-blue-200 dark:border-blue-800/40">
              <span>Showing stations starting with "{activeLetter}"</span>
              <button 
                onClick={() => setActiveLetter(null)}
                className="underline hover:opacity-80 cursor-pointer"
              >
                Show All
              </button>
            </div>
          )}

          {/* Suggested Stations Section (Visible when search is empty) */}
          {!searchTerm && !activeLetter && selectedLineFilter === 'ALL' && (
            <section className="mt-2">
              <div className="px-4 py-2 bg-gray-100/60 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  KEY HUB STATIONS
                </h3>
              </div>
              <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800/80">
                {SUGGESTED_STATIONS.map((st) => (
                  <div
                    key={st.name}
                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-[#1B1E26] transition"
                  >
                    <button
                      onClick={() => handleChooseStation(st.name)}
                      className="flex-1 flex items-center gap-3 text-left cursor-pointer"
                    >
                      <div className={`w-3.5 h-3.5 rounded-full ${getPipBgClass(st.lines as MetroLineId[])} shrink-0 shadow-xs border border-black/10`} />
                      <div>
                        <div className="font-bold text-sm text-gray-900 dark:text-white">
                          {getStationName(st.name, language)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {st.lines.map(l => getLineName(l, language)).join(' • ')}
                        </div>
                      </div>
                    </button>

                    {onOpenStationDetail && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenStationDetail(st.name);
                        }}
                        title="View Station Details & Map"
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-blue-500 transition cursor-pointer"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Station List Results */}
          <section className="mt-2">
            <div className="px-4 py-2 bg-gray-100/60 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                ALL STATIONS ({filteredStations.length})
              </h3>
            </div>

            {filteredStations.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-400">
                <MapPin className="w-8 h-8 mx-auto mb-2 opacity-40 text-blue-500" />
                <p className="font-bold text-sm text-gray-700 dark:text-gray-300">No matching station name in directory</p>
                {searchTerm && (
                  <button
                    onClick={() => handleChooseStation(searchTerm)}
                    className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-xs shadow-md hover:bg-blue-700 transition cursor-pointer"
                  >
                    Use "{searchTerm}" as Station
                  </button>
                )}
                <p className="text-xs text-gray-500 mt-2">Or select a nearby hub or line filter above</p>
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800/80">
                {filteredStations.map((station, idx) => (
                  <div
                    key={`${station.id}_${idx}`}
                    className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-[#1B1E26] transition"
                  >
                    <button
                      onClick={() => handleChooseStation(station.name)}
                      className="flex-1 flex items-center gap-3 text-left cursor-pointer"
                    >
                      <div className={`w-3.5 h-3.5 rounded-full ${getPipBgClass(station.lines)} shrink-0 shadow-xs border border-black/10`} />
                      <div>
                        <div className="font-bold text-sm text-gray-900 dark:text-white flex items-center gap-2">
                          <span>{getStationName(station.name, language)}</span>
                          {station.isInterchange && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                              {t('interchange', language)}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {station.lines.map(l => getLineName(l, language)).join(' • ')}
                        </div>
                      </div>
                    </button>

                    {onOpenStationDetail && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenStationDetail(station.name);
                        }}
                        title="View Station Details & Map"
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-blue-500 transition cursor-pointer shrink-0"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recent Searches Section */}
          {!searchTerm && !activeLetter && recentSearches.length > 0 && (
            <section className="mt-4">
              <div className="px-4 py-2 bg-gray-100/60 dark:bg-gray-800/40 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {t('recentSearches', language)}
                </h3>
                <button
                  onClick={handleClearRecents}
                  className="text-blue-600 dark:text-blue-400 text-xs font-bold hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800/80">
                {recentSearches.map((searchItem) => (
                  <button
                    key={searchItem}
                    onClick={() => handleChooseStation(searchItem)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-[#1B1E26] transition text-left cursor-pointer"
                  >
                    <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {getStationName(searchItem, language)}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Side Alphabet Quick Scroller */}
        <div className="w-7 shrink-0 flex flex-col items-center justify-center py-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 sticky top-0 h-full select-none bg-gray-50/90 dark:bg-[#16181F]/90 backdrop-blur-xs border-l border-gray-200 dark:border-gray-800">
          <div className="flex flex-col gap-[2px] items-center touch-none">
            {ALPHABET.map((letter) => {
              const isActive = activeLetter === letter;
              return (
                <button
                  key={letter}
                  onClick={() => {
                    setActiveLetter(prev => prev === letter ? null : letter);
                    setSearchTerm('');
                  }}
                  className={`hover:scale-125 transition-transform cursor-pointer w-4 h-4 flex items-center justify-center rounded-full ${
                    isActive ? 'text-white bg-blue-600 font-black scale-110 shadow-xs' : 'hover:text-blue-600'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
