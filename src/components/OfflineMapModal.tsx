import React, { useState } from 'react';
import { X, Download, Landmark, Search, MapPin } from 'lucide-react';
import { DelhiHeritageMetroMap } from '../map/DelhiHeritageMetroMap';

interface OfflineMapModalProps {
  onClose: () => void;
}

const HERITAGE_SITES = [
  { id: 1, name: 'Fatehpuri Masjid', metro: 'Chandni Chowk' },
  { id: 2, name: 'Gurudwara Sis Ganj Sahib', metro: 'Chandni Chowk' },
  { id: 3, name: 'Jama Masjid', metro: 'Jama Masjid' },
  { id: 4, name: 'Shri Gauri Shankar Mandir', metro: 'Lal Quila' },
  { id: 5, name: 'Lal Jain Mandir', metro: 'Chandni Chowk' },
  { id: 6, name: 'Red Fort (World Heritage)', metro: 'Red Fort' },
  { id: 7, name: 'Sunehri Masjid', metro: 'Chandni Chowk' },
  { id: 8, name: 'Feroz Shah Kotla Fort', metro: 'ITO' },
  { id: 9, name: 'Birla Mandir', metro: 'RK Ashram Marg' },
  { id: 10, name: 'Gurudwara Bangla Sahib', metro: 'Shivaji Stadium' },
  { id: 11, name: 'Safdarjung Tomb', metro: 'Jor Bagh' },
  { id: 12, name: 'Gurudwara Rakab Ganj', metro: 'Janpath' },
  { id: 13, name: 'Sansad Bhawan', metro: 'Central Secretariat' },
  { id: 14, name: 'Rashtrapati Bhavan', metro: 'Central Secretariat' },
  { id: 15, name: 'Purana Quila', metro: 'Central Secretariat' },
  { id: 16, name: 'India Gate', metro: 'Central Secretariat' },
  { id: 17, name: 'Arab Serai', metro: 'Hazrat Nizamuddin' },
  { id: 18, name: 'Hazrat Nizamuddin Dargah', metro: 'Hazrat Nizamuddin' },
  { id: 19, name: "Humayun's Tomb (World Heritage)", metro: 'JLN Stadium' },
  { id: 20, name: 'Akshardham', metro: 'Akshardham' },
  { id: 21, name: 'Lotus Temple', metro: 'Kalkaji Mandir' },
  { id: 22, name: 'Qutub Minar (World Heritage)', metro: 'Qutub Minar' },
  { id: 23, name: 'Tughlakabad', metro: 'Tughlakabad' },
];

export const OfflineMapModal: React.FC<OfflineMapModalProps> = ({ onClose }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'map' | 'heritage'>('map');
  const [searchQuery, setSearchQuery] = useState('');

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const filteredSites = HERITAGE_SITES.filter(
    (site) =>
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.metro.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col h-screen w-screen overflow-hidden animate-in fade-in duration-200">
      {/* Top Header */}
      <header className="bg-white dark:bg-[#181A20] px-4 py-2.5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between z-50 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <span>Delhi Heritage Tourism Metro Map</span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                Offline Ready
              </span>
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Complete network route map with heritage site index
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="hidden md:flex bg-gray-100 dark:bg-gray-800 p-1 rounded-full text-xs font-bold">
            <button
              onClick={() => setActiveTab('map')}
              className={`px-3 py-1 rounded-full transition cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-white dark:bg-[#252830] text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Metro Map
            </button>
            <button
              onClick={() => setActiveTab('heritage')}
              className={`px-3 py-1 rounded-full transition cursor-pointer ${
                activeTab === 'heritage'
                  ? 'bg-white dark:bg-[#252830] text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Heritage Index ({HERITAGE_SITES.length})
            </button>
          </div>

          <button
            onClick={handleDownload}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{downloadSuccess ? 'Downloaded!' : 'Save Map'}</span>
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content View */}
      {activeTab === 'map' ? (
        <main className="flex-1 bg-[#FAF3E0] relative overflow-hidden flex flex-col">
          <DelhiHeritageMetroMap />
        </main>
      ) : (
        /* Heritage Index View */
        <main className="flex-1 bg-gray-50 dark:bg-[#12141A] p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white dark:bg-[#181A20] p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-xs">
              <div>
                <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-amber-500" />
                  <span>Delhi Heritage Sites & Nearest Metro Stations</span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Official tourism guide linking historic landmarks to DMRC metro stations
                </p>
              </div>

              {/* Search input */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search site or station..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-full bg-gray-100 dark:bg-gray-800 border-none text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Table Grid */}
            <div className="bg-white dark:bg-[#181A20] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-xs divide-y divide-gray-100 dark:divide-gray-800">
              <div className="grid grid-cols-12 bg-gray-50 dark:bg-gray-800/60 p-3 text-xs font-bold uppercase text-gray-500 dark:text-gray-400 tracking-wider">
                <div className="col-span-2 sm:col-span-1">#</div>
                <div className="col-span-6 sm:col-span-7">Heritage Site</div>
                <div className="col-span-4 sm:col-span-4 text-right sm:text-left">Nearest Metro</div>
              </div>

              {filteredSites.map((site) => (
                <div
                  key={site.id}
                  className="grid grid-cols-12 p-3 sm:p-3.5 items-center hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition text-sm"
                >
                  <div className="col-span-2 sm:col-span-1 font-extrabold text-amber-600 dark:text-amber-400 text-xs">
                    {site.id}
                  </div>
                  <div className="col-span-6 sm:col-span-7 font-bold text-gray-900 dark:text-white pr-2 flex items-center gap-1.5">
                    <span>{site.name}</span>
                    {site.name.includes('World Heritage') && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-black bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                        UNESCO
                      </span>
                    )}
                  </div>
                  <div className="col-span-4 sm:col-span-4 flex items-center justify-end sm:justify-start gap-1 font-semibold text-blue-600 dark:text-blue-400">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{site.metro}</span>
                  </div>
                </div>
              ))}

              {filteredSites.length === 0 && (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400 text-xs font-medium">
                  No heritage sites matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* Footer / Switch view on mobile */}
      <footer className="bg-white dark:bg-[#181A20] p-3 border-t border-gray-200 dark:border-gray-800 z-50 shrink-0 flex items-center justify-between gap-2">
        <div className="flex md:hidden bg-gray-100 dark:bg-gray-800 p-1 rounded-full text-xs font-bold w-full justify-center">
          <button
            onClick={() => setActiveTab('map')}
            className={`flex-1 py-1.5 rounded-full transition text-center cursor-pointer ${
              activeTab === 'map'
                ? 'bg-white dark:bg-[#252830] text-gray-900 dark:text-white shadow-xs'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Metro Map
          </button>
          <button
            onClick={() => setActiveTab('heritage')}
            className={`flex-1 py-1.5 rounded-full transition text-center cursor-pointer ${
              activeTab === 'heritage'
                ? 'bg-white dark:bg-[#252830] text-gray-900 dark:text-white shadow-xs'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            Heritage Sites Index
          </button>
        </div>

        <button
          onClick={handleDownload}
          className="hidden md:flex w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>{downloadSuccess ? 'Map Saved!' : 'Download Offline Map'}</span>
        </button>
      </footer>
    </div>
  );
};


