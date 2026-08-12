import React, { useState, useEffect } from 'react';
import { ActiveTab, RecentRoute, FavoriteStation, AppSettings, RouteResultData } from './types';
import { DEFAULT_FAVORITES, DEFAULT_RECENT_ROUTES, calculateRoute } from './data/metroData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeDashboard } from './components/HomeDashboard';
import { StationSearchModal } from './components/StationSearchModal';
import { RouteResult } from './components/RouteResult';
import { LiveNavigation } from './components/LiveNavigation';
import { LineExplorer } from './components/LineExplorer';
import { FavoritesView } from './components/FavoritesView';
import { SettingsView } from './components/SettingsView';
import { StationDetailModal } from './components/StationDetailModal';
import { notificationService } from './utils/notificationService';
import { testFirestoreConnection } from './utils/firebase';
import { syncStationsToFirestore, subscribeNetworkMetrics, NetworkMetricsData } from './utils/stationSyncService';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [fromStation, setFromStation] = useState<string>('');
  const [toStation, setToStation] = useState<string>('');

  const [searchModalMode, setSearchModalMode] = useState<'from' | 'to' | 'favorite' | null>(null);
  const [activeRoute, setActiveRoute] = useState<RouteResultData | null>(null);
  const [isLiveNavActive, setIsLiveNavActive] = useState<boolean>(false);
  const [selectedStationDetail, setSelectedStationDetail] = useState<string | null>(null);
  const [networkMetrics, setNetworkMetrics] = useState<NetworkMetricsData | null>(null);

  // Initialize Firebase Firestore connection & sync station database
  useEffect(() => {
    testFirestoreConnection().then(() => {
      syncStationsToFirestore();
    });

    const unsubscribe = subscribeNetworkMetrics((metrics) => {
      setNetworkMetrics(metrics);
    });

    return () => unsubscribe();
  }, []);

  // Load favorites from local storage
  const [favorites, setFavorites] = useState<FavoriteStation[]>(() => {
    try {
      const saved = localStorage.getItem('metrox_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load recent routes
  const [recentRoutes, setRecentRoutes] = useState<RecentRoute[]>(() => {
    try {
      const saved = localStorage.getItem('metrox_recents');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load settings
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('metrox_settings');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      darkMode: false,
      notifications: true,
      language: 'English',
      offlineMapsSize: '24 MB',
    };
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('metrox_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('metrox_recents', JSON.stringify(recentRoutes));
    } catch {}
  }, [recentRoutes]);

  useEffect(() => {
    try {
      localStorage.setItem('metrox_settings', JSON.stringify(settings));
    } catch {}
  }, [settings]);

  // Apply dark mode class on mount or change
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  // Apply language and iOS Hindi font class on mount or change
  useEffect(() => {
    document.documentElement.lang = settings.language === 'Hindi' ? 'hi' : settings.language === 'Punjabi' ? 'pa' : 'en';
    if (settings.language === 'Hindi') {
      document.documentElement.classList.add('lang-hi');
    } else {
      document.documentElement.classList.remove('lang-hi');
    }
  }, [settings.language]);

  // Sync NotificationService enabled state
  useEffect(() => {
    notificationService.setEnabled(settings.notifications);
  }, [settings.notifications]);

  const handleToggleDarkMode = () => {
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleToggleLanguage = () => {
    setSettings((prev) => ({
      ...prev,
      language: prev.language === 'Hindi' ? 'English' : 'Hindi',
    }));
  };

  // Handle station selection from search modal
  const handleSelectStation = (stationName: string) => {
    if (searchModalMode === 'from') {
      setFromStation(stationName);
    } else if (searchModalMode === 'to') {
      setToStation(stationName);
    } else if (searchModalMode === 'favorite') {
      const newFav: FavoriteStation = {
        id: `fav_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        name: stationName,
        stationName: stationName,
        iconName: 'star',
      };
      setFavorites(prev => {
        if (prev.some(f => f.stationName.toLowerCase() === stationName.toLowerCase())) {
          return prev;
        }
        return [...prev, newFav];
      });
    }
    setSearchModalMode(null);
  };

  // Handle Find Route calculation
  const handleFindRoute = () => {
    if (!fromStation.trim()) {
      setSearchModalMode('from');
      return;
    }
    if (!toStation.trim()) {
      setSearchModalMode('to');
      return;
    }
    const computed = calculateRoute(fromStation.trim(), toStation.trim());
    
    // Add to recent routes history
    const newRecent: RecentRoute = {
      id: `rec_${Date.now()}`,
      from: computed.fromStation,
      to: computed.toStation,
      primaryLine: computed.steps[0]?.line || 'Yellow',
      durationMins: computed.totalTimeMins,
      fare: computed.totalFare,
      timestamp: Date.now(),
    };

    setRecentRoutes(prev => [newRecent, ...prev.filter(r => !(r.from === computed.fromStation && r.to === computed.toStation)).slice(0, 5)]);
    setActiveRoute(computed);
  };

  const handleSwapStations = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  const handleSelectRecentRoute = (route: RecentRoute) => {
    setFromStation(route.from);
    setToStation(route.to);
    const computed = calculateRoute(route.from, route.to);
    setActiveRoute(computed);
  };

  const handleSelectFavorite = (fav: FavoriteStation) => {
    setToStation(fav.stationName);
    if (!fromStation.trim()) {
      setSearchModalMode('from');
      return;
    }
    const computed = calculateRoute(fromStation.trim(), fav.stationName);
    setActiveRoute(computed);
  };

  const handleRemoveFavorite = (favId: string) => {
    setFavorites(prev => prev.filter(f => f.id !== favId));
  };

  const handleToggleFavorite = (stName: string) => {
    const exists = favorites.some((f) => f.stationName.toLowerCase() === stName.toLowerCase());
    if (exists) {
      setFavorites((prev) => prev.filter((f) => f.stationName.toLowerCase() !== stName.toLowerCase()));
    } else {
      setFavorites((prev) => [
        ...prev,
        { id: `fav_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`, name: stName, stationName: stName, iconName: 'star' },
      ]);
    }
  };

  const handleSelectStationForRouteFromLineExplorer = (stationName: string, target: 'from' | 'to') => {
    if (target === 'from') {
      setFromStation(stationName);
    } else {
      setToStation(stationName);
    }
    setActiveTab('home');
  };

  const handleClearHistory = () => {
    setRecentRoutes([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121418] text-gray-900 dark:text-white antialiased transition-colors duration-200">
      
      {/* Show active full-screen route details if route active */}
      {activeRoute ? (
        <RouteResult
          routeData={activeRoute}
          onBack={() => setActiveRoute(null)}
          onStartNavigation={() => setIsLiveNavActive(true)}
          onOpenStationDetail={(st) => setSelectedStationDetail(st)}
          language={settings.language}
        />
      ) : (
        <>
          {/* Main Top Header Bar */}
          <Header />

          {/* Active Tab View Rendering */}
          {activeTab === 'home' && (
            <HomeDashboard
              fromStation={fromStation}
              toStation={toStation}
              setFromStation={setFromStation}
              setToStation={setToStation}
              onSwapStations={handleSwapStations}
              onOpenSearch={(mode) => setSearchModalMode(mode)}
              onFindRoute={handleFindRoute}
              recentRoutes={recentRoutes}
              favorites={favorites}
              onSelectRecentRoute={handleSelectRecentRoute}
              onSelectFavorite={handleSelectFavorite}
              onAddFavorite={() => setSearchModalMode('favorite')}
              networkMetrics={networkMetrics}
              language={settings.language}
            />
          )}

          {activeTab === 'routes' && (
            <LineExplorer
              onSelectStationForRoute={handleSelectStationForRouteFromLineExplorer}
              onOpenStationDetail={(st) => setSelectedStationDetail(st)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              language={settings.language}
            />
          )}

          {activeTab === 'favorites' && (
            <FavoritesView
              favorites={favorites}
              onSelectFavorite={handleSelectFavorite}
              onAddFavorite={() => setSearchModalMode('favorite')}
              onRemoveFavorite={handleRemoveFavorite}
              language={settings.language}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              settings={settings}
              onUpdateSettings={setSettings}
              onClearHistory={handleClearHistory}
            />
          )}

          {/* Fixed Bottom Navigation Bar */}
          <BottomNav
            activeTab={activeTab}
            language={settings.language}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              setActiveRoute(null);
            }}
          />
        </>
      )}

      {/* Station Search Modal */}
      {searchModalMode && (
        <StationSearchModal
          mode={searchModalMode}
          currentValue={searchModalMode === 'from' ? fromStation : searchModalMode === 'to' ? toStation : ''}
          onSelectStation={handleSelectStation}
          onClose={() => setSearchModalMode(null)}
          onOpenStationDetail={(st) => setSelectedStationDetail(st)}
          language={settings.language}
        />
      )}

      {/* Station Detail Modal with Interactive Mini Map */}
      {selectedStationDetail && (
        <StationDetailModal
          stationName={selectedStationDetail}
          onClose={() => setSelectedStationDetail(null)}
          onSelectForRoute={(stName, target) => {
            if (target === 'from') setFromStation(stName);
            else setToStation(stName);
            setActiveTab('home');
          }}
          onToggleFavorite={handleToggleFavorite}
          isFavorite={favorites.some((f) => f.stationName.toLowerCase() === selectedStationDetail.toLowerCase())}
          language={settings.language}
        />
      )}

      {/* Live Turn-by-Turn Navigation Mode */}
      {isLiveNavActive && activeRoute && (
        <LiveNavigation
          routeData={activeRoute}
          notificationsEnabled={settings.notifications}
          onToggleNotifications={() => setSettings(s => ({ ...s, notifications: !s.notifications }))}
          onExit={() => setIsLiveNavActive(false)}
        />
      )}
    </div>
  );
}
