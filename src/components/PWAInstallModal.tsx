import React, { useState, useEffect } from 'react';
import { X, Smartphone, Download, Share, PlusSquare, CheckCircle2, Sparkles, ArrowRight, ExternalLink, Copy, Check } from 'lucide-react';
import { usePWAInstall } from '../pwa';

interface PWAInstallModalProps {
  onClose: () => void;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ onClose }) => {
  const { isInstallable, isIOS, isInstalled, triggerInstall } = usePWAInstall();
  const [isInIframe, setIsInIframe] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsInIframe(window.self !== window.top);
  }, []);

  const handleInstallClick = async () => {
    const success = await triggerInstall();
    if (success) {
      onClose();
    }
  };

  const getAppUrl = () => {
    try {
      if (window.location.origin && window.location.origin !== 'null' && !window.location.origin.includes('about:')) {
        return window.location.origin;
      }
    } catch {
      // fallback
    }
    return window.location.href;
  };

  const handleOpenNewTab = () => {
    window.open(getAppUrl(), '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getAppUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#1C1E24] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="relative p-5 pb-4 border-b border-gray-100 dark:border-gray-800/80 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-md shrink-0 flex items-center justify-center">
              <img src="/favicon.svg" alt="MetroX Logo" className="w-10 h-10 rounded-xl" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
                  PWA Web App
                </span>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </div>
              <h3 className="text-lg font-black tracking-tight mt-0.5">Install MetroX App</h3>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-gray-800 dark:text-gray-200 text-sm">
          
          {isInstalled ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h4 className="font-extrabold text-base text-emerald-600 dark:text-emerald-400">
                MetroX is Installed!
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                You are already running MetroX as a native app on your device home screen.
              </p>
            </div>
          ) : (
            <>
              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40">
                  <span className="text-lg">⚡</span>
                  <div className="font-bold text-xs text-blue-900 dark:text-blue-300 mt-1">Instant Access</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">Launch from Home Screen</div>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="text-lg">📡</span>
                  <div className="font-bold text-xs text-emerald-900 dark:text-emerald-300 mt-1">Offline Work</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">No Internet Required</div>
                </div>
              </div>

              {/* Iframe Preview Warning & Open in New Tab Button */}
              {isInIframe && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 space-y-2.5">
                  <div className="flex items-center gap-2 font-bold text-xs">
                    <span className="text-base">⚠️</span>
                    <span>Preview Frame Detected</span>
                  </div>
                  <p className="text-xs text-gray-700 dark:text-gray-300">
                    Browsers block PWA installation inside preview frames. Please open the app in a new tab or copy the link to your phone browser.
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={handleOpenNewTab}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in New Tab</span>
                    </button>
                    <button
                      onClick={handleCopyLink}
                      className="py-2.5 px-3 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Link'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Direct One-Click Install for Android/Chrome */}
              {isInstallable && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800/50 space-y-3">
                  <div className="flex items-center gap-2 font-bold text-blue-900 dark:text-blue-200 text-sm">
                    <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>Ready for 1-Click Install</span>
                  </div>
                  <button
                    onClick={handleInstallClick}
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-black text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Install MetroX Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Step-by-Step Instructions for iOS Safari */}
              {isIOS && (
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-3">
                  <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2 text-xs uppercase tracking-wider">
                    <Smartphone className="w-4 h-4 text-blue-500" />
                    <span>iPhone / Safari Instructions</span>
                  </div>
                  <ol className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">1</span>
                      <span>Tap the <strong>Share button</strong> <Share className="w-3.5 h-3.5 inline text-blue-500" /> in Safari menu bar</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">2</span>
                      <span>Scroll down & select <strong>Add to Home Screen</strong> <PlusSquare className="w-3.5 h-3.5 inline text-emerald-500" /></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">3</span>
                      <span>Tap <strong>Add</strong> at top right to complete installation</span>
                    </li>
                  </ol>
                </div>
              )}

              {/* Android / Chrome manual instructions if deferred prompt not yet available */}
              {!isInstallable && !isIOS && (
                <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 space-y-2.5">
                  <div className="font-bold text-gray-900 dark:text-white flex items-center gap-2 text-xs uppercase tracking-wider">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span>Android / Chrome Instructions</span>
                  </div>
                  <ol className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                      <span>Tap the <strong>3-dots menu button (⋮)</strong> in Chrome browser</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                      <span>Select <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                      <span>Confirm installation to launch MetroX directly as a full-screen app!</span>
                    </li>
                  </ol>
                </div>
              )}
            </>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold text-xs transition cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
