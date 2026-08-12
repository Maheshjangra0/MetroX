import React, { useState, useEffect } from 'react';
import { RouteResultData, MetroLineId } from '../types';
import { METRO_LINES } from '../data/metroData';
import { ArrowLeft, ArrowDown, Train, Footprints, Clock, Flag, Navigation, ChevronDown, ChevronUp, RefreshCw, Star, Info, Volume2, VolumeX, Radio } from 'lucide-react';
import { Language, t } from '../utils/i18n';
import { getStationName, getLineName } from '../utils/stationTranslations';
import { audioService } from '../utils/audioService';

interface RouteResultProps {
  routeData: RouteResultData;
  onBack: () => void;
  onStartNavigation: () => void;
  onOpenStationDetail?: (stationName: string) => void;
  language?: Language;
}

export const RouteResult: React.FC<RouteResultProps> = ({
  routeData,
  onBack,
  onStartNavigation,
  onOpenStationDetail,
  language = 'English',
}) => {
  // Track expanded state for intermediate station dropdowns
  const [expandedStepIds, setExpandedStepIds] = useState<Record<string, boolean>>({});
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    return () => {
      audioService.stop();
    };
  }, []);

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      audioService.stop();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      audioService.announceRoute(routeData, language);
      
      // Auto reset playing state after estimated time or stop
      const interval = setInterval(() => {
        if (!audioService.isSpeaking()) {
          setIsPlayingAudio(false);
          clearInterval(interval);
        }
      }, 1000);
    }
  };

  const toggleExpand = (stepId: string) => {
    setExpandedStepIds(prev => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const getLineBadge = (lineKey: MetroLineId) => {
    const line = METRO_LINES[lineKey] || METRO_LINES.Yellow;
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-2xs ${line.bgClass} ${line.textClass}`}>
        {getLineName(line.name, language)}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121418] text-gray-900 dark:text-white flex flex-col font-sans antialiased transition-colors duration-200">
      {/* Header Bar */}
      <header className="bg-white/95 dark:bg-[#1A1D24]/95 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between w-full px-4 py-3 sticky top-0 z-50 backdrop-blur-md shadow-xs">
        <div className="flex items-center justify-between max-w-2xl mx-auto w-full">
          <button
            onClick={onBack}
            aria-label="Back to search"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition active:scale-95 cursor-pointer font-semibold text-xs shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('search', language)}</span>
          </button>
          
          <h1 className="text-base font-black tracking-tight text-gray-900 dark:text-white flex items-center gap-1">
            <span className="text-blue-600 dark:text-blue-400 font-black">MetroX</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold ml-1">{t('routes', language)}</span>
          </h1>

          <div className="w-16" /> {/* Spacer */}
        </div>
      </header>

      {/* Main Route View Content */}
      <main className="flex-1 max-w-2xl lg:max-w-5xl mx-auto w-full px-4 sm:px-6 pt-4 sm:pt-6 pb-32 sm:pb-36">
        
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start space-y-6 lg:space-y-0">
          
          {/* Left Column on PC: Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <section className="bg-white dark:bg-[#1C1F26] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm">
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-1">
                      {t('originStation', language)}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white">
                      {getStationName(routeData.fromStation, language)}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400 font-semibold mt-1">
                      <ArrowDown className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>{t('destination', language)}: <strong className="text-gray-900 dark:text-white">{getStationName(routeData.toStation, language)}</strong></span>
                    </div>
                  </div>

                  {/* Audio Route Announcement Button */}
                  <button
                    type="button"
                    onClick={handleToggleAudio}
                    className={`flex items-center gap-2 px-3 py-2 rounded-2xl font-bold text-xs transition active:scale-95 cursor-pointer shadow-sm ${
                      isPlayingAudio
                        ? 'bg-amber-500 text-white ring-4 ring-amber-300/50 animate-pulse'
                        : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60'
                    }`}
                    title={isPlayingAudio ? t('stopAudio', language) : t('listenRoute', language)}
                  >
                    {isPlayingAudio ? (
                      <>
                        <Radio className="w-4 h-4 animate-spin text-white" />
                        <span>{t('stopAudio', language)}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        <span>{t('listenRoute', language)}</span>
                      </>
                    )}
                  </button>
                </div>

                <hr className="border-gray-100 dark:border-gray-800" />

                {/* Metrics Bar */}
                <div className="grid grid-cols-3 divide-x divide-gray-100 dark:divide-gray-800 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {t('travelTime', language)}
                    </span>
                    <span className="text-lg sm:text-xl font-black text-gray-900 dark:text-white mt-0.5">
                      {routeData.totalTimeMins} {t('min', language)}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Token / QR
                    </span>
                    <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                      ₹{routeData.totalFare}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {t('stations', language)}
                    </span>
                    <span className="text-lg sm:text-xl font-black text-gray-900 dark:text-white mt-0.5">
                      {routeData.totalStations}
                    </span>
                  </div>
                </div>

                {/* DMRC Fare Breakdown Pill Bar */}
                <div className="bg-slate-50 dark:bg-gray-800/60 rounded-xl p-3 border border-gray-200/80 dark:border-gray-700/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
                      Smart Card (10% Off)
                    </span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                      ₹{routeData.smartCardFare ?? Math.round(routeData.totalFare * 0.9)}
                    </span>
                  </div>

                  {routeData.timeLimitMins && (
                    <div className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <span>DMRC Station Time Limit:</span>
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{routeData.timeLimitMins} Mins</span>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column on PC: Step by Step Timeline */}
          <div className="lg:col-span-7">
            <section className="relative">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4 px-1">
                {t('stepByStep', language)}
              </h2>

              <div className="flex flex-col gap-0">
                {routeData.steps.map((step) => {
                  const isExpanded = !!expandedStepIds[step.id];
                  const lineInfo = METRO_LINES[step.line] || METRO_LINES.Yellow;

                  if (step.isInterchange) {
                    return (
                      <div key={step.id} className="relative flex gap-4 pb-8 group">
                        <div className="absolute left-[15px] top-6 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 z-0" />

                        <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 bg-purple-600 text-white shadow-md flex items-center justify-center">
                          <RefreshCw className="w-4 h-4 animate-spin-[4s]" />
                        </div>

                        <div className="flex-1 bg-purple-50/90 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/60 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 block">
                                {t('interchange', language)}
                              </span>
                              <h3 
                                onClick={() => onOpenStationDetail && onOpenStationDetail(step.stationName)}
                                className="text-base font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer flex items-center gap-1"
                              >
                                <span>{getStationName(step.stationName, language)}</span>
                                <Info className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                              </h3>
                            </div>
                            {getLineBadge(step.line)}
                          </div>

                          <p className="text-xs font-semibold text-purple-900 dark:text-purple-200 flex items-center gap-1.5 mt-1">
                            <Footprints className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                            <span>{step.actionText}</span>
                          </p>

                          {step.subText && (
                            <div className="mt-2 pt-2 border-t border-purple-200/60 dark:border-purple-800/40">
                              <p className="text-xs text-purple-700 dark:text-purple-300 flex items-center gap-1.5 font-medium">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{step.subText}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  if (step.isEnd) {
                    return (
                      <div key={step.id} className="relative flex gap-4 group">
                        <div 
                          className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 text-white shadow-md flex items-center justify-center"
                          style={{ backgroundColor: lineInfo.color }}
                        >
                          <Flag className="w-4 h-4 fill-current text-white" />
                        </div>

                        <div className="flex-1 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
                          <div className="flex justify-between items-start mb-1">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                                {t('destination', language)}
                              </span>
                              <h3 
                                onClick={() => onOpenStationDetail && onOpenStationDetail(step.stationName)}
                                className="text-base font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer flex items-center gap-1"
                              >
                                <span>{getStationName(step.stationName, language)}</span>
                                <Info className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                              </h3>
                            </div>
                            {getLineBadge(step.line)}
                          </div>

                          <p className="text-xs font-semibold text-gray-800 dark:text-gray-300 flex items-center gap-1.5 mt-2">
                            <Flag className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>{step.actionText}</span>
                          </p>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={step.id} className="relative flex gap-4 pb-8 group">
                      <div 
                        className="absolute left-[15px] top-6 bottom-0 w-1 z-0" 
                        style={{ backgroundColor: lineInfo.color }}
                      />

                      <div 
                        className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full border-2 border-white dark:border-gray-900 shadow-md flex items-center justify-center"
                        style={{ backgroundColor: lineInfo.color }}
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
                      </div>

                      <div className="flex-1 bg-white dark:bg-[#1C1F26] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            {step.isStart && (
                              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                                {t('originStation', language)}
                              </span>
                            )}
                            <h3 
                              onClick={() => onOpenStationDetail && onOpenStationDetail(step.stationName)}
                              className="text-base font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer flex items-center gap-1"
                            >
                              <span>{getStationName(step.stationName, language)}</span>
                              <Info className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400 shrink-0" />
                            </h3>
                          </div>
                          {getLineBadge(step.line)}
                        </div>

                        <p className="text-xs font-semibold text-gray-900 dark:text-gray-200 flex items-center gap-1.5 font-medium">
                          <Train className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                          <span>{step.actionText}</span>
                        </p>

                        {step.subText && (
                          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => toggleExpand(step.id)}
                              className="text-xs font-bold text-blue-700 dark:text-blue-400 flex items-center justify-between hover:underline cursor-pointer"
                            >
                              <span>{step.subText}</span>
                              {step.intermediateStations && step.intermediateStations.length > 0 && (
                                <span className="flex items-center gap-1 text-[11px] bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded-full">
                                  {isExpanded ? 'Hide' : 'View'} ({step.intermediateStations.length})
                                  {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                </span>
                              )}
                            </button>

                            {isExpanded && step.intermediateStations && (
                              <div 
                                className="mt-2 pl-3 border-l-2 space-y-1.5 py-1 animate-in slide-in-from-top-1 duration-200"
                                style={{ borderColor: lineInfo.color }}
                              >
                                {step.intermediateStations.map((st, sIdx) => (
                                  <div 
                                    key={sIdx} 
                                    onClick={() => onOpenStationDetail && onOpenStationDetail(st)}
                                    className="text-xs font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer flex items-center gap-2"
                                  >
                                    <span 
                                      className="w-1.5 h-1.5 rounded-full" 
                                      style={{ backgroundColor: lineInfo.color }}
                                    />
                                    <span>{getStationName(st, language)}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

        </div>

        <div className="h-12 w-full" aria-hidden="true" />
      </main>

      {/* Floating Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent dark:from-[#121418] dark:via-[#121418]/95 pt-8 z-40 max-w-2xl lg:max-w-md mx-auto">
        <button
          onClick={onStartNavigation}
          className="w-full h-[52px] rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition cursor-pointer"
        >
          <Navigation className="w-5 h-5 fill-current" />
          <span>{t('startLiveNav', language)}</span>
        </button>
      </div>
    </div>
  );
};
