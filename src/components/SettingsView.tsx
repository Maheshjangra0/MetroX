import React, { useState, useEffect } from 'react';
import { AppSettings } from '../types';
import { ChevronRight, Check, Info, Download, Share, Wrench, Bell, Moon, Globe, Trash2, Smartphone, Sparkles } from 'lucide-react';
import { OfflineMapModal } from './OfflineMapModal';
import { AppleNotificationBanner } from './AppleNotificationBanner';
import { PWAInstallModal } from './PWAInstallModal';
import { notificationService, NotificationPermissionState } from '../utils/notificationService';
import { Language, t } from '../utils/i18n';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (updater: (prev: AppSettings) => AppSettings) => void;
  onClearHistory: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onClearHistory,
}) => {
  const [showShareToast, setShowShareToast] = useState(false);
  const [showClearToast, setShowClearToast] = useState(false);
  const [showOfflineMapModal, setShowOfflineMapModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showPWAModal, setShowPWAModal] = useState(false);

  const [permissionState, setPermissionState] = useState<NotificationPermissionState>(() =>
    notificationService.getPermission()
  );
  const [appleBanner, setAppleBanner] = useState<{ enabled: boolean; message?: string } | null>(null);

  const lang: Language = settings.language || 'English';

  useEffect(() => {
    const unsubscribe = notificationService.subscribePermissionChange((perm) => {
      setPermissionState(perm);
    });
    return unsubscribe;
  }, []);

  const handleToggleDarkMode = () => {
    onUpdateSettings((prev) => {
      const nextDarkMode = !prev.darkMode;
      if (nextDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { ...prev, darkMode: nextDarkMode };
    });
  };

  const handleToggleNotifications = async () => {
    const nextVal = !settings.notifications;
    onUpdateSettings((prev) => ({ ...prev, notifications: nextVal }));
    notificationService.setEnabled(nextVal);

    if (nextVal) {
      const perm = await notificationService.requestPermission();
      setPermissionState(perm);
      if (perm === 'granted') {
        notificationService.sendTripAlert('Rajiv Chowk', 'Trip alerts & service updates enabled!');
        setAppleBanner({
          enabled: true,
          message: 'Notifications & trip alerts enabled',
        });
      } else if (perm === 'denied') {
        setAppleBanner({
          enabled: true,
          message: 'Enabled in app, but browser notifications blocked',
        });
      } else {
        setAppleBanner({
          enabled: true,
          message: 'Notifications & trip alerts enabled',
        });
      }
    } else {
      setAppleBanner({
        enabled: false,
        message: 'Notifications & trip alerts disabled',
      });
    }
  };

  const handleShareApp = () => {
    if (navigator.share) {
      navigator.share({
        title: 'MetroX Delhi Metro Route Planner',
        text: 'Check out MetroX for fast, accurate Delhi Metro routes and offline navigation!',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    }
  };

  const handleClearHistoryClick = () => {
    onClearHistory();
    setShowClearToast(true);
    setTimeout(() => setShowClearToast(false), 3000);
  };

  return (
    <main className="w-full max-w-2xl lg:max-w-4xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-28 sm:pb-32 space-y-4 sm:space-y-5 font-sans">
      
      {/* Toast Notification Popups */}
      {showShareToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>App link copied to clipboard!</span>
        </div>
      )}

      {showClearToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>{t('clearHistoryNotice', lang)}</span>
        </div>
      )}

      {appleBanner && (
        <AppleNotificationBanner
          enabled={appleBanner.enabled}
          message={appleBanner.message}
          onClose={() => setAppleBanner(null)}
        />
      )}

      {/* Preferences Section */}
      <div>
        <h2 className="text-xs font-extrabold tracking-wider uppercase text-gray-500 dark:text-gray-400 mb-1.5 px-1">
          Preferences
        </h2>

        <div className="bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80 shadow-2xs divide-y divide-gray-100 dark:divide-gray-800/70">
          
          {/* Dark Appearance Toggle */}
          <div 
            onClick={handleToggleDarkMode}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-gray-900 dark:bg-[#2A2D36] flex items-center justify-center shrink-0 shadow-2xs">
                <Moon className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                  Dark Appearance
                </span>
                <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
                  {settings.darkMode ? 'Dark Theme Active' : 'Light Theme Active'}
                </span>
              </div>
            </div>

            {/* iOS Style Switch */}
            <label className="relative inline-flex items-center cursor-pointer" onClick={(e) => e.stopPropagation()}>
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={handleToggleDarkMode}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#34C759] shadow-2xs" />
            </label>
          </div>

          {/* Notifications Toggle / Row */}
          <div 
            onClick={handleToggleNotifications}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-red-500 flex items-center justify-center shrink-0 shadow-2xs">
                <Bell className="w-3.5 h-3.5 text-white fill-current" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                Notifications
              </span>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-xs sm:text-sm font-normal text-gray-500 dark:text-gray-400">
                {settings.notifications ? 'Enabled' : 'Disabled'}
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            </div>
          </div>

          {/* Language Row */}
          <div 
            onClick={() => setShowLanguageModal(true)}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center shrink-0 shadow-2xs">
                <Globe className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                Language
              </span>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-xs sm:text-sm font-normal text-gray-500 dark:text-gray-400">
                {settings.language === 'Hindi' ? 'English / हिंदी' : 'English'}
              </span>
              <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            </div>
          </div>

          {/* Offline Maps */}
          <div 
            onClick={() => setShowOfflineMapModal(true)}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shrink-0 shadow-2xs">
                <Download className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                Offline Maps
              </span>
            </div>

            <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          </div>

          {/* Install MetroX PWA App */}
          <div 
            onClick={() => setShowPWAModal(true)}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-blue-50/60 dark:hover:bg-blue-950/30 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shrink-0 shadow-2xs">
                <Smartphone className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
                  Install MetroX App
                  <span className="px-1.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 font-bold text-[10px] uppercase">
                    PWA
                  </span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-xs text-blue-600 dark:text-blue-400 font-bold group-hover:underline">
                Add to Phone
              </span>
              <ChevronRight className="w-4 h-4 text-blue-500" />
            </div>
          </div>

        </div>
      </div>

      {/* About Section */}
      <div>
        <h2 className="text-xs font-extrabold tracking-wider uppercase text-gray-500 dark:text-gray-400 mb-1.5 px-1">
          About
        </h2>

        <div className="bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80 shadow-2xs divide-y divide-gray-100 dark:divide-gray-800/70">
          
          {/* About MetroX */}
          <div 
            onClick={() => setShowAboutModal(true)}
            className="flex items-center justify-between py-2.5 px-3.5 hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center shrink-0 shadow-2xs">
                <Info className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                About MetroX
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500" />
          </div>

          {/* Version */}
          <div className="flex items-center justify-between py-2.5 px-3.5">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-gray-500 dark:bg-gray-600 flex items-center justify-center shrink-0 shadow-2xs">
                <Wrench className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white tracking-tight">
                Version
              </span>
            </div>
            <span className="text-xs sm:text-sm font-normal text-gray-500 dark:text-gray-400">
              v1.0.0 (Build 100)
            </span>
          </div>

          {/* Share MetroX Action */}
          <button
            onClick={handleShareApp}
            className="w-full py-2.5 px-3.5 flex items-center justify-center gap-2 text-blue-500 dark:text-[#0A84FF] font-semibold text-sm hover:bg-blue-50/50 dark:hover:bg-blue-950/20 transition cursor-pointer"
          >
            <Share className="w-4 h-4 text-blue-500 dark:text-[#0A84FF]" />
            <span>Share MetroX</span>
          </button>
        </div>
      </div>

      {/* Clear Search History Action Card */}
      <div className="bg-white dark:bg-[#181A20] rounded-2xl overflow-hidden border border-gray-200/80 dark:border-gray-800/80 shadow-2xs">
        <button
          onClick={handleClearHistoryClick}
          className="w-full py-2.5 sm:py-3 px-4 text-center font-semibold text-sm sm:text-base text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition cursor-pointer"
        >
          Clear Search History
        </button>
      </div>

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#181A20] text-gray-900 dark:text-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">
              Select Language
            </h3>
            
            <div className="space-y-2">
              <button
                onClick={() => {
                  onUpdateSettings((prev) => ({ ...prev, language: 'English' }));
                  setShowLanguageModal(false);
                }}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between font-bold text-sm cursor-pointer transition ${
                  settings.language === 'English'
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                    : 'bg-gray-100 dark:bg-gray-800/60 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <span>English</span>
                {settings.language === 'English' && <Check className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  onUpdateSettings((prev) => ({ ...prev, language: 'Hindi' }));
                  setShowLanguageModal(false);
                }}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between font-bold text-sm cursor-pointer transition ${
                  settings.language === 'Hindi'
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                    : 'bg-gray-100 dark:bg-gray-800/60 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <span>हिंदी (Hindi)</span>
                {settings.language === 'Hindi' && <Check className="w-4 h-4" />}
              </button>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowLanguageModal(false)}
                className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-bold text-xs hover:opacity-80 transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Offline Map Modal */}
      {showOfflineMapModal && (
        <OfflineMapModal onClose={() => setShowOfflineMapModal(false)} />
      )}

      {/* PWA Install Modal */}
      {showPWAModal && (
        <PWAInstallModal onClose={() => setShowPWAModal(false)} />
      )}

      {/* About MetroX Information Modal */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#181A20] text-gray-900 dark:text-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-gray-200 dark:border-gray-800 space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-blue-600 dark:text-blue-400">MetroX</span>
                <span className="text-xs bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-full">
                  Offline Transit
                </span>
              </div>
              <button
                onClick={() => setShowAboutModal(false)}
                className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              <p>
                <strong>MetroX</strong> is an offline-first, high-speed Delhi Metro & NCR transit route planner. Built for privacy, speed, and real-time station guidance without requiring logins or subscriptions.
              </p>
              <p>
                Whether you are commuting across Delhi, Gurgaon, Noida, Faridabad, or Ghaziabad, MetroX calculates exact fares, line interchanges, travel times, and platform numbers in milliseconds.
              </p>
              
              <div className="bg-gray-50 dark:bg-gray-800/60 p-3.5 rounded-2xl border border-gray-100 dark:border-gray-700 space-y-2 text-xs font-medium text-gray-800 dark:text-gray-200">
                <div className="flex items-center gap-2">
                  <span className="text-blue-500">⚡</span>
                  <span><strong>100% Offline Mode:</strong> Works without internet connection.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-500">🔒</span>
                  <span><strong>Zero Tracking:</strong> No sign-in or personal data required.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-purple-500">🚊</span>
                  <span><strong>All 9 Metro Lines:</strong> Complete Yellow, Blue, Red, Violet, Pink, Magenta, Green, Orange, and Aqua network coverage.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-500">🗺️</span>
                  <span><strong>Official DMRC Fares:</strong> Updated slab calculations from ₹11 to ₹64.</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  Designed & Developed by <span className="text-blue-600 dark:text-blue-400 font-black">Mahesh Jangra</span>
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowAboutModal(false)}
                className="px-5 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom spacer */}
      <div className="h-10 w-full" aria-hidden="true" />
    </main>
  );
};

