import React, { useState, useEffect, useRef } from 'react';
import { RouteResultData } from '../types';
import { Navigation, Bell, BellOff, Volume2, VolumeX, X, CheckCircle2, Train, ArrowRight, Zap, Radio } from 'lucide-react';
import { notificationService } from '../utils/notificationService';
import { audioService } from '../utils/audioService';
import { AppleNotificationBanner } from './AppleNotificationBanner';

interface LiveNavigationProps {
  routeData: RouteResultData;
  notificationsEnabled?: boolean;
  onToggleNotifications?: () => void;
  onExit: () => void;
}

export const LiveNavigation: React.FC<LiveNavigationProps> = ({
  routeData,
  notificationsEnabled = true,
  onToggleNotifications,
  onExit,
}) => {
  const [currentStationIndex, setCurrentStationIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [lastAlertToast, setLastAlertToast] = useState<string | null>(null);
  const [appleBanner, setAppleBanner] = useState<{ enabled: boolean; message?: string } | null>(null);
  const [isRealTimeMode, setIsRealTimeMode] = useState(true); // true = Real-time (120s / 2 mins), false = Demo (10s)
  const [secondsRemaining, setSecondsRemaining] = useState(120);

  const prevStationRef = useRef<number>(-1);
  const midTransitFiredRef = useRef<boolean>(false);

  // Interval duration based on mode (120s or 10s)
  const stationIntervalSecs = isRealTimeMode ? 120 : 10;

  // Collect all stop station names in sequence
  const allStops = React.useMemo(() => {
    const stops: string[] = [];
    routeData.steps.forEach((step) => {
      if (!stops.includes(step.stationName)) {
        stops.push(step.stationName);
      }
      if (step.intermediateStations) {
        step.intermediateStations.forEach((st) => {
          if (!stops.includes(st)) {
            stops.push(st);
          }
        });
      }
    });
    return stops;
  }, [routeData]);

  // Reset seconds counter when station index or mode changes
  useEffect(() => {
    setSecondsRemaining(stationIntervalSecs);
    midTransitFiredRef.current = false;
  }, [currentStationIndex, isRealTimeMode, stationIntervalSecs]);

  // Handle Dispatching Real-time Trip Alert Notifications via NotificationService
  useEffect(() => {
    if (prevStationRef.current === currentStationIndex) return;
    prevStationRef.current = currentStationIndex;

    const curStation = allStops[currentStationIndex] || routeData.fromStation;
    const nxtStation = allStops[currentStationIndex + 1] || routeData.toStation;

    // Determine if current station is an interchange
    const matchingStep = routeData.steps.find(
      (s) => s.stationName.toLowerCase() === curStation.toLowerCase()
    );
    const isInterchange = matchingStep?.isInterchange;

    let alertMessage = '';

    if (currentStationIndex === 0) {
      alertMessage = `Journey Started! ${routeData.fromStation} → ${routeData.toStation}. Next: ${nxtStation}. Watch the gap!`;
      notificationService.sendTripAlert(curStation, alertMessage);
    } else if (currentStationIndex === allStops.length - 1) {
      alertMessage = `Destination Reached! Arrived at ${curStation}. Please watch the gap between train & platform!`;
      notificationService.sendTripAlert(curStation, alertMessage);
    } else if (isInterchange) {
      alertMessage = `Interchange Alert: Change lines at ${curStation}! Next: ${nxtStation}. Watch the gap!`;
      notificationService.sendTripAlert(curStation, alertMessage);
    } else {
      alertMessage = `Arrived at ${curStation}. Next stop: ${nxtStation} (${currentStationIndex + 1}/${allStops.length}). Please watch the gap!`;
      notificationService.sendTripAlert(curStation, alertMessage);
    }

    setLastAlertToast(alertMessage);

    // Speak Live Station Announcement if not muted (with mandatory gap warning)
    if (!isMuted) {
      audioService.announceStation(curStation, nxtStation, !!isInterchange, matchingStep?.line, 'Hindi');
    }

    const toastTimer = setTimeout(() => setLastAlertToast(null), 3800);
    return () => clearTimeout(toastTimer);
  }, [currentStationIndex, allStops, routeData, isMuted]);

  // Live countdown timer and station progression (every 1 second tick)
  useEffect(() => {
    if (currentStationIndex >= allStops.length - 1) {
      setIsCompleted(true);
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining((prevSec) => {
        if (prevSec <= 1) {
          // Advance to next station
          setCurrentStationIndex((idx) => idx + 1);
          return stationIntervalSecs;
        }

        // Mid-transit safety & gap reminder check (halfway mark: 60s or 5s)
        const halfPoint = Math.floor(stationIntervalSecs / 2);
        if (prevSec === halfPoint && !midTransitFiredRef.current) {
          midTransitFiredRef.current = true;
          const curSt = allStops[currentStationIndex];
          const nxtSt = allStops[currentStationIndex + 1];
          const midMsg = `⚠️ Train en route (${curSt} → ${nxtSt}): Please watch the gap between the train and platform!`;
          setLastAlertToast(midMsg);
          notificationService.sendTripAlert('DMRC Safety', midMsg);
          if (!isMuted) {
            audioService.announceMidJourneySafety('Hindi');
          }
        }

        return prevSec - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentStationIndex, allStops, stationIntervalSecs, isMuted]);

  // Format seconds into MM:SS
  const formatTimeRemaining = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      audioService.stop();
      setLastAlertToast('Voice announcements muted');
      setTimeout(() => setLastAlertToast(null), 2500);
    } else {
      setLastAlertToast('Voice announcements enabled');
      setTimeout(() => setLastAlertToast(null), 2500);
    }
  };
  const currentStation = allStops[currentStationIndex] || routeData.fromStation;
  const nextStation = allStops[currentStationIndex + 1] || routeData.toStation;
  const progressPercent = Math.round(((currentStationIndex + 1) / allStops.length) * 100);

  const handleNotificationBellClick = async () => {
    const nextVal = !notificationsEnabled;
    if (onToggleNotifications) {
      onToggleNotifications();
    }
    notificationService.setEnabled(nextVal);

    if (nextVal) {
      const perm = await notificationService.requestPermission();
      if (perm === 'granted') {
        notificationService.sendTripAlert(currentStation, 'Live trip alerts enabled for this journey!');
      }
      setAppleBanner({
        enabled: true,
        message: 'Live trip alerts active for this journey',
      });
    } else {
      setAppleBanner({
        enabled: false,
        message: 'Live trip alerts silenced',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-50 dark:bg-[#121418] text-gray-900 dark:text-white flex flex-col h-screen w-screen overflow-hidden animate-in fade-in duration-200">
      {appleBanner && (
        <AppleNotificationBanner
          enabled={appleBanner.enabled}
          message={appleBanner.message}
          onClose={() => setAppleBanner(null)}
        />
      )}
      {/* Navigation Top Header Bar */}
      <header className="bg-blue-600 text-white px-4 py-4 shadow-md sticky top-0 z-50 shrink-0">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-full animate-pulse">
              <Navigation className="w-5 h-5 fill-current text-white" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-extrabold text-white/80 tracking-wider">Live Navigation</p>
              <h2 className="text-base sm:text-lg font-black truncate max-w-[180px] sm:max-w-[280px]">
                {routeData.fromStation} → {routeData.toStation}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Notification Toggle Button */}
            <button
              onClick={handleNotificationBellClick}
              className={`p-2 rounded-full transition cursor-pointer relative ${
                notificationsEnabled ? 'bg-amber-400 text-slate-900 shadow-md ring-2 ring-amber-300/60' : 'bg-white/10 hover:bg-white/20 text-white/70'
              }`}
              title={notificationsEnabled ? 'Trip Alerts Active (Click to toggle)' : 'Enable Trip Alerts'}
            >
              {notificationsEnabled ? (
                <Bell className="w-5 h-5 fill-slate-900 animate-bounce" />
              ) : (
                <BellOff className="w-5 h-5" />
              )}
            </button>

            <button
              onClick={handleToggleMute}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition cursor-pointer font-extrabold text-xs shadow-sm ${
                isMuted
                  ? 'bg-red-500/90 hover:bg-red-600 text-white ring-2 ring-red-300/40'
                  : 'bg-emerald-500/90 hover:bg-emerald-600 text-white ring-2 ring-emerald-300/40'
              }`}
              title={isMuted ? 'Voice Announcements Muted (Click to Unmute)' : 'Voice Announcements Active (Click to Mute)'}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden sm:inline">Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Audio ON</span>
                </>
              )}
            </button>
            <button
              onClick={onExit}
              className="p-2 rounded-full hover:bg-white/20 transition cursor-pointer"
              title="Exit Navigation"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-xl mx-auto mt-3 bg-white/20 h-2 rounded-full overflow-hidden">
          <div
            className="bg-amber-300 h-full transition-all duration-500 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Real-time Notification Alert Banner Overlay */}
      {lastAlertToast && (
        <div className="bg-slate-900 dark:bg-slate-800 text-white px-4 py-2.5 shadow-lg border-b border-blue-500/30 flex items-center justify-between text-xs font-bold animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2.5 max-w-xl mx-auto w-full">
            <span className="p-1 rounded-md bg-amber-400 text-slate-950 font-black shrink-0">
              <Zap className="w-3.5 h-3.5 fill-current" />
            </span>
            <span className="truncate">{lastAlertToast}</span>
          </div>
        </div>
      )}

      {/* Main Live Dashboard View */}
      <main className="flex-1 overflow-y-auto max-w-xl lg:max-w-2xl mx-auto w-full px-4 sm:px-6 py-4 pb-28 sm:pb-32 flex flex-col justify-between space-y-4">
        
        {/* Next Stop Hero Box */}
        <div className="mt-2 space-y-3">
          <div className="bg-white dark:bg-[#1C1F26] rounded-2xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-bl-2xl font-bold text-xs flex items-center gap-1 border-b border-l border-blue-100 dark:border-blue-900/40">
              <Bell className="w-3.5 h-3.5" /> Live Alerts {notificationsEnabled ? 'ON' : 'OFF'}
            </div>

            <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
              Currently At: <span className="text-blue-600 dark:text-blue-400 font-black">{currentStation}</span>
            </p>

            {isCompleted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-2 animate-bounce" />
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Destination Reached!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">You have arrived at {routeData.toStation}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-2">
                  Please watch the gap between the train and the platform!
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white mt-2 flex items-center gap-2">
                  <span>Next: {nextStation}</span>
                  <ArrowRight className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
                </h3>

                <div className="mt-3 inline-flex items-center gap-2 bg-amber-500/10 dark:bg-amber-400/10 text-amber-700 dark:text-amber-300 px-3 py-1.5 rounded-xl border border-amber-500/20 text-xs font-black">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                  <span>Next Station Arrival in: {formatTimeRemaining(secondsRemaining)}</span>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2 flex-wrap">
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                    <Train className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>Non-stop transit (~2 mins)</span>
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleMute}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-xs cursor-pointer transition active:scale-95 ${
                        isMuted
                          ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 hover:bg-red-200'
                          : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200'
                      }`}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>{isMuted ? 'Muted' : 'Audio ON'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (isMuted) {
                          setIsMuted(false);
                        }
                        const matchingStep = routeData.steps.find(
                          (s) => s.stationName.toLowerCase() === currentStation.toLowerCase()
                        );
                        audioService.announceStation(currentStation, nextStation, !!matchingStep?.isInterchange, matchingStep?.line, 'Hindi');
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 hover:bg-blue-100 font-bold text-xs cursor-pointer transition active:scale-95"
                    >
                      <Radio className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Announce</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>


        </div>

        {/* Live Station Timeline List */}
        <div className="my-6 bg-white dark:bg-[#1C1F26] rounded-2xl p-5 border border-gray-200 dark:border-gray-800 shadow-sm">
          <h4 className="text-xs font-extrabold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
            Route Stops ({currentStationIndex + 1} / {allStops.length})
          </h4>

          <div className="space-y-3 relative pl-2">
            {allStops.map((stopName, idx) => {
              const isPast = idx < currentStationIndex;
              const isCurrent = idx === currentStationIndex;

              return (
                <div key={stopName} className="flex items-center gap-3">
                  <div className="relative flex items-center justify-center">
                    {isCurrent ? (
                      <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shadow-md ring-4 ring-blue-500/20">
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                      </div>
                    ) : isPast ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800" />
                    )}
                  </div>

                  <span
                    className={`text-sm font-semibold ${
                      isCurrent
                        ? 'text-blue-600 dark:text-blue-400 font-black text-base'
                        : isPast
                        ? 'text-gray-400 line-through'
                        : 'text-gray-800 dark:text-gray-200'
                    }`}
                  >
                    {stopName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Exit Button */}
        <div className="pb-6">
          <button
            onClick={onExit}
            className="w-full h-12 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white font-bold text-sm hover:bg-gray-300 dark:hover:bg-gray-700 transition active:scale-98 cursor-pointer"
          >
            End Live Navigation
          </button>
        </div>
      </main>
    </div>
  );
};

