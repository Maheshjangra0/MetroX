import React, { useEffect } from 'react';
import { Bell, BellOff, CheckCircle2, XCircle } from 'lucide-react';
import { audioService } from '../utils/audioService';

interface AppleNotificationBannerProps {
  enabled: boolean;
  message?: string;
  onClose: () => void;
}

export const AppleNotificationBanner: React.FC<AppleNotificationBannerProps> = ({
  enabled,
  message,
  onClose,
}) => {
  useEffect(() => {
    // Play Apple official notification chime immediately on mount
    audioService.playAppleNotificationSound(enabled);

    const timer = setTimeout(() => {
      onClose();
    }, 3200);

    return () => clearTimeout(timer);
  }, [enabled, onClose]);

  return (
    <div className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-[9999] pointer-events-auto transition-all duration-300 ease-out animate-in slide-in-from-top-6 fade-in duration-300">
      <div className="bg-slate-950/95 dark:bg-black/95 text-white backdrop-blur-2xl border border-white/20 rounded-[26px] shadow-[0_20px_50px_rgba(0,0,0,0.6)] px-4 sm:px-5 py-3 flex items-center gap-3.5 min-w-[290px] sm:min-w-[340px] max-w-[92vw] sm:max-w-md">
        {/* Apple iOS Icon Container */}
        <div
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-inner transition-all duration-300 ${
            enabled
              ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 text-slate-950 shadow-emerald-500/30 ring-2 ring-emerald-300/50'
              : 'bg-gradient-to-br from-rose-500 to-red-700 text-white shadow-rose-500/30 ring-2 ring-rose-400/40'
          }`}
        >
          {enabled ? (
            <Bell className="w-5 h-5 animate-pulse" />
          ) : (
            <BellOff className="w-5 h-5" />
          )}
        </div>

        {/* Content Details */}
        <div className="flex-1 min-w-0 space-y-0.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/60 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block"></span>
              MetroX Alerts
            </span>
            <span className="text-[10px] font-bold text-white/40">just now</span>
          </div>

          <p className="text-xs sm:text-sm font-black text-white truncate flex items-center gap-1.5">
            {enabled ? (
              <>
                <span>Notifications Turned ON</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 inline shrink-0" />
              </>
            ) : (
              <>
                <span>Notifications Turned OFF</span>
                <XCircle className="w-4 h-4 text-rose-400 inline shrink-0" />
              </>
            )}
          </p>

          <p className="text-[11px] font-semibold text-gray-300/90 truncate">
            {message || (enabled ? 'Live metro alerts & updates active' : 'Trip notifications silenced')}
          </p>
        </div>

        {/* Right Toggle Badge */}
        <div className="pl-1 shrink-0">
          <div
            className={`w-9 h-5 rounded-full p-0.5 flex items-center transition-colors duration-300 ${
              enabled ? 'bg-emerald-500 justify-end' : 'bg-zinc-700 justify-start'
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
