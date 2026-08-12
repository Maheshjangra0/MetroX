import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Landmark, Search, Info, MapPin } from 'lucide-react';

interface Station {
  id: string;
  name: string;
  x: number;
  y: number;
  lines: string[];
  isInterchange?: boolean;
  heritageId?: number;
  heritageName?: string;
}

const HERITAGE_INDEX = [
  { id: 1, name: 'Fatehpuri Masjid', station: 'Chandni Chowk', x: 590, y: 430 },
  { id: 2, name: 'Gurudwara Sis Ganj Sahib', station: 'Chandni Chowk', x: 590, y: 430 },
  { id: 3, name: 'Jama Masjid', station: 'Jama Masjid', x: 630, y: 435 },
  { id: 4, name: 'Shri Gauri Shankar Mandir', station: 'Lal Quila', x: 635, y: 410 },
  { id: 5, name: 'Lal Jain Mandir', station: 'Chandni Chowk', x: 590, y: 430 },
  { id: 6, name: 'Red Fort (World Heritage)', station: 'Red Fort', x: 635, y: 410, unesco: true },
  { id: 7, name: 'Sunehri Masjid', station: 'Chandni Chowk', x: 590, y: 430 },
  { id: 8, name: 'Feroz Shah Kotla Fort', station: 'ITO', x: 635, y: 490 },
  { id: 9, name: 'Birla Mandir', station: 'RK Ashram Marg', x: 510, y: 510 },
  { id: 10, name: 'Gurudwara Bangla Sahib', station: 'Shivaji Stadium', x: 540, y: 520 },
  { id: 11, name: 'Safdarjung Tomb', station: 'Jor Bagh', x: 580, y: 620 },
  { id: 12, name: 'Gurudwara Rakab Ganj', station: 'Janpath', x: 580, y: 550 },
  { id: 13, name: 'Sansad Bhawan', station: 'Central Secretariat', x: 580, y: 575 },
  { id: 14, name: 'Rashtrapati Bhavan', station: 'Central Secretariat', x: 580, y: 575 },
  { id: 15, name: 'Purana Quila', station: 'Pragati Maidan / Supreme Court', x: 670, y: 520 },
  { id: 16, name: 'India Gate', station: 'Central Secretariat', x: 580, y: 575 },
  { id: 17, name: 'Arab Serai', station: 'Hazrat Nizamuddin', x: 670, y: 590 },
  { id: 18, name: 'Hazrat Nizamuddin Dargah', station: 'Hazrat Nizamuddin', x: 670, y: 590 },
  { id: 19, name: "Humayun's Tomb (World Heritage)", station: 'JLN Stadium', x: 630, y: 620, unesco: true },
  { id: 20, name: 'Akshardham', station: 'Akshardham', x: 710, y: 550 },
  { id: 21, name: 'Lotus Temple', station: 'Kalkaji Mandir', x: 630, y: 680 },
  { id: 22, name: 'Qutub Minar (World Heritage)', station: 'Qutub Minar', x: 520, y: 810, unesco: true },
  { id: 23, name: 'Tughlakabad', station: 'Tughlakabad', x: 670, y: 780 },
];

export const DelhiHeritageMetroMap: React.FC = () => {
  const [zoom, setZoom] = useState(1);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedHeritage, setHighlightedHeritage] = useState<number | null>(null);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.7));
  const handleResetZoom = () => setZoom(1);

  // Filter heritage sites
  const filteredHeritage = HERITAGE_INDEX.filter(
    (h) =>
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.station.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-[#FFF9EE] text-gray-900 overflow-hidden relative font-sans">
      {/* Map Control Header Bar */}
      <div className="bg-[#FAF3E0] px-4 py-2.5 border-b border-[#E2D5B5] flex flex-wrap items-center justify-between gap-2 shrink-0 z-20 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="bg-amber-600 text-white p-1.5 rounded-lg shadow-xs">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-sm sm:text-base text-[#5A2D0C] uppercase tracking-wide">
              Delhi Heritage Tourism Metro Map
            </h1>
            <p className="text-[11px] text-[#8C5828] font-medium hidden sm:block">
              Official Tourism Route Guide & Historic Landmark Network
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-48 sm:w-64">
          <Search className="w-3.5 h-3.5 text-amber-800 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search heritage or station..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1 text-xs rounded-full bg-[#FFFDF5] border border-[#D9C49D] text-[#4A2810] focus:outline-none focus:ring-2 focus:ring-amber-600 placeholder:text-amber-800/60"
          />
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-[#FFFDF5] p-1 rounded-lg border border-[#D9C49D]">
          <button
            onClick={handleZoomOut}
            className="p-1.5 hover:bg-[#F2E6C9] rounded text-[#5A2D0C] transition cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-bold px-1.5 text-[#5A2D0C] min-w-[38px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 hover:bg-[#F2E6C9] rounded text-[#5A2D0C] transition cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-1.5 hover:bg-[#F2E6C9] rounded text-[#5A2D0C] transition cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Parchment Map View */}
      <div className="flex-1 relative overflow-auto bg-[#FAF3E0] flex items-center justify-center p-2 sm:p-6 select-none">
        <div
          className="transition-transform duration-200 origin-center shadow-xl border-2 border-[#D4C097] rounded-xl overflow-hidden bg-[#FFFDF5]"
          style={{
            transform: `scale(${zoom})`,
            width: '1000px',
            height: '920px',
            minWidth: '1000px',
            minHeight: '920px',
          }}
        >
          <svg
            viewBox="0 0 1000 920"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background Parchment Grid */}
            <defs>
              <pattern id="heritage-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(180, 140, 90, 0.08)" strokeWidth="1" />
              </pattern>
              <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.15" />
              </filter>
            </defs>
            <rect width="1000" height="920" fill="#FFFBF0" />
            <rect width="1000" height="920" fill="url(#heritage-grid)" />

            {/* TOP LEFT HEADER BANNER */}
            <g transform="translate(30, 25)">
              <rect width="360" height="48" rx="4" fill="#E86100" stroke="#8A3200" strokeWidth="2" filter="url(#shadow)" />
              <text x="180" y="30" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="serif" textAnchor="middle" letterSpacing="1">
                DELHI HERITAGE TOURISM METRO MAP
              </text>

              {/* Train Graphic Emblem */}
              <rect x="375" y="4" width="50" height="40" rx="6" fill="#1C3F60" stroke="#0D2235" strokeWidth="2" />
              <circle cx="390" cy="34" r="3" fill="#FFD700" />
              <circle cx="410" cy="34" r="3" fill="#FFD700" />
              <rect x="382" y="10" width="36" height="16" rx="2" fill="#E2F1FF" />
            </g>

            {/* TOP LEFT SYMBOLS LEGEND */}
            <g transform="translate(30, 85)">
              <rect width="210" height="150" rx="4" fill="#FFFDF8" stroke="#D4C097" strokeWidth="1.5" />
              <text x="12" y="20" fill="#5A2D0C" fontSize="11" fontWeight="bold">Metro Station:</text>
              <circle cx="120" cy="16" r="6" fill="none" stroke="#E50914" strokeWidth="2" />
              <circle cx="120" cy="16" r="2" fill="#E50914" />

              <text x="12" y="38" fill="#5A2D0C" fontSize="11" fontWeight="bold">Inter-changing Station:</text>
              <circle cx="150" cy="34" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
              <circle cx="150" cy="34" r="3" fill="#000000" />

              <text x="12" y="56" fill="#5A2D0C" fontSize="11" fontWeight="bold">Airport:</text>
              <path d="M 100 56 L 105 51 L 107 53 L 104 56 L 108 59 L 106 60 L 102 57 Z" fill="#0058BC" />

              <text x="12" y="74" fill="#5A2D0C" fontSize="11" fontWeight="bold">Hospital:</text>
              <text x="100" y="76" fill="#E50914" fontSize="14" fontWeight="bold">+</text>

              <text x="12" y="92" fill="#5A2D0C" fontSize="11" fontWeight="bold">Heritage Sites:</text>
              <polygon points="110,84 112,89 117,89 113,92 115,97 110,94 105,97 107,92 103,89 108,89" fill="#E86100" />

              <text x="12" y="110" fill="#5A2D0C" fontSize="11" fontWeight="bold">Museum:</text>
              <rect x="100" y="100" width="12" height="12" fill="#1C3F60" />
              <text x="103" y="110" fill="#FFFFFF" fontSize="9" fontWeight="bold">M</text>

              <text x="12" y="128" fill="#5A2D0C" fontSize="11" fontWeight="bold">Underground Station:</text>
              <line x1="130" y1="125" x2="170" y2="125" stroke="#000000" strokeWidth="3" strokeDasharray="3 3" />
            </g>

            {/* TOP RIGHT HERITAGE SITES TABLE */}
            <g transform="translate(720, 25)">
              <rect width="250" height="310" rx="4" fill="#FFFDF8" stroke="#D4C097" strokeWidth="1.5" />
              <rect width="250" height="22" fill="#EBF4FF" stroke="#D4C097" strokeWidth="1" />
              <text x="10" y="15" fill="#1C3F60" fontSize="10" fontWeight="extrabold">S.No</text>
              <text x="45" y="15" fill="#1C3F60" fontSize="10" fontWeight="extrabold">Heritage Sites</text>
              <text x="175" y="15" fill="#1C3F60" fontSize="10" fontWeight="extrabold">Nearest Metro</text>

              {HERITAGE_INDEX.slice(0, 15).map((h, idx) => (
                <g key={h.id} transform={`translate(0, ${25 + idx * 18})`} className="cursor-pointer hover:opacity-80" onClick={() => setHighlightedHeritage(h.id)}>
                  <rect width="250" height="17" fill={highlightedHeritage === h.id ? '#FFE8C5' : idx % 2 === 0 ? '#FFFFFF' : '#FFFBF0'} />
                  <text x="12" y="12" fill="#5A2D0C" fontSize="9" fontWeight="bold">{h.id}</text>
                  <text x="35" y="12" fill={h.unesco ? '#990000' : '#2A1506'} fontSize="9" fontWeight={h.unesco ? 'bold' : 'normal'}>
                    {h.name.length > 22 ? h.name.substring(0, 20) + '..' : h.name}
                  </text>
                  <text x="175" y="12" fill="#0058BC" fontSize="8.5" fontWeight="semibold">{h.station}</text>
                </g>
              ))}
            </g>

            {/* METRO ROUTE LINES PATHS */}

            {/* RED LINE */}
            <path d="M 100 370 L 320 370 L 440 370 L 580 370 L 780 370" stroke="#E50914" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <text x="50" y="374" fill="#E50914" fontSize="11" fontWeight="bold">Rithala ←</text>
            <text x="790" y="374" fill="#E50914" fontSize="11" fontWeight="bold">→ Shaheed Sthal (New Bus Adda)</text>

            {/* YELLOW LINE (North -> South) */}
            <path d="M 440 100 L 440 370 L 580 430 L 580 575 L 580 620 L 520 810 L 440 880" stroke="#FFC700" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="440" y="90" fill="#D4A000" fontSize="11" fontWeight="black" textAnchor="middle">Samaypur Badli ↑</text>
            <text x="440" y="898" fill="#D4A000" fontSize="11" fontWeight="black" textAnchor="middle">Millennium City Centre ↓</text>

            {/* BLUE LINE (West -> East) */}
            <path d="M 160 650 L 320 650 L 500 520 L 580 520 L 670 520 L 740 520 L 880 520" stroke="#0058BC" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 740 520 L 840 450" stroke="#0058BC" strokeWidth="5" strokeDasharray="5 3" />
            <text x="60" y="654" fill="#0058BC" fontSize="11" fontWeight="bold">Dwarka Sector 21 ←</text>
            <text x="890" y="524" fill="#0058BC" fontSize="11" fontWeight="bold">→ Noida Electronic City / Vaishali</text>

            {/* VIOLET LINE */}
            <path d="M 580 370 L 635 435 L 635 490 L 580 575 L 580 620 L 630 680 L 670 780 L 720 860" stroke="#8A2BE2" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <text x="725" y="875" fill="#8A2BE2" fontSize="10" fontWeight="bold">↓ Raja Nahar Singh (Ballabhgarh)</text>

            {/* PINK LINE (Ring Line) */}
            <path d="M 440 180 L 320 370 L 320 520 L 320 650 L 520 730 L 670 730 L 780 650 L 780 370 Z" stroke="#FF69B4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="440" y="170" fill="#FF69B4" fontSize="10" fontWeight="bold" textAnchor="middle">Majlis Park ↺ Shiv Vihar (Pink Line)</text>

            {/* GREEN LINE (Main Line: Inderlok <-> Brigadier Hoshiyar Singh, Branch: Kirti Nagar <-> Ashok Park Main) */}
            <path d="M 2 440 L 320 440 L 380 410 L 440 370" stroke="#008000" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 500 520 L 440 465 L 380 410" stroke="#008000" strokeWidth="5" strokeDasharray="6 3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="2" y="458" fill="#008000" fontSize="10" fontWeight="bold">Brigadier Hoshiyar Singh ←</text>

            {/* MAGENTA LINE */}
            <path d="M 320 650 L 520 730 L 630 680 L 740 680 L 850 680" stroke="#D10074" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            <text x="855" y="684" fill="#D10074" fontSize="10" fontWeight="bold">→ Botanical Garden (Magenta Line)</text>

            {/* AIRPORT EXPRESS ORANGE LINE */}
            <path d="M 500 520 L 420 600 L 320 650 L 260 670" stroke="#FF8C00" strokeWidth="6" strokeDasharray="8 4" strokeLinecap="round" />
            <text x="505" y="510" fill="#FF8C00" fontSize="10" fontWeight="bold">New Delhi (Airport Express)</text>
            <text x="250" y="685" fill="#FF8C00" fontSize="10" fontWeight="bold">Yashobhoomi Dwarka Sec 25</text>

            {/* GREY LINE */}
            <path d="M 320 650 L 240 650" stroke="#808080" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="230" y="645" fill="#555555" fontSize="10" fontWeight="bold">← Dhansa Bus Stand (Grey Line)</text>

            {/* AQUA LINE (Noida Sector 51 -> Depot) */}
            <path d="M 880 520 L 920 520 L 960 560 L 960 660" stroke="#00C8C8" strokeWidth="6" strokeDasharray="6 3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="880" y="508" fill="#00A0A0" fontSize="10" fontWeight="bold">Noida Sec 51 (Aqua Line) ↔ Depot</text>

            {/* RAPID METRO GURUGRAM (Loop connected at Sikanderpur) */}
            <path d="M 520 810 L 480 840 L 480 890 L 530 910 L 560 870 L 520 810" stroke="#9333EA" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="360" y="865" fill="#7E22CE" fontSize="10" fontWeight="bold">Rapid Metro Cyber City / Sec 55-56 ↺</text>

            {/* KEY INTERCHANGE STATIONS & HERITAGE NODES */}

            {/* Kashmere Gate Hub (Red / Yellow / Violet) */}
            <g transform="translate(580, 370)" className="cursor-pointer" onClick={() => setSelectedStation('Kashmere Gate')}>
              <circle r="11" fill="#FFFFFF" stroke="#E50914" strokeWidth="4" filter="url(#shadow)" />
              <circle r="5" fill="#000000" />
              <text x="16" y="4" fill="#8A0000" fontSize="12" fontWeight="900">Kashmere Gate</text>
            </g>

            {/* Chandni Chowk (Yellow Line + Heritage) */}
            <g transform="translate(590, 430)" className="cursor-pointer" onClick={() => setSelectedStation('Chandni Chowk')}>
              <circle r="7" fill="#FFC700" stroke="#000000" strokeWidth="2" />
              <polygon points="0,-12 3,-6 8,-6 4,-2 6,4 0,0 -6,4 -4,-2 -8,-6 -3,-6" fill="#E86100" transform="translate(10, -5)" />
              <text x="-110" y="4" fill="#5A2D0C" fontSize="11" fontWeight="extrabold">Chandni Chowk ★</text>
            </g>

            {/* Rajiv Chowk (Yellow / Blue Interchange) */}
            <g transform="translate(580, 520)" className="cursor-pointer" onClick={() => setSelectedStation('Rajiv Chowk')}>
              <circle r="12" fill="#FFFFFF" stroke="#0058BC" strokeWidth="4" filter="url(#shadow)" />
              <circle r="5" fill="#FFC700" />
              <text x="-105" y="4" fill="#003B80" fontSize="13" fontWeight="900">Rajiv Chowk (CP)</text>
            </g>

            {/* Central Secretariat (Yellow / Violet) */}
            <g transform="translate(580, 575)" className="cursor-pointer" onClick={() => setSelectedStation('Central Secretariat')}>
              <circle r="9" fill="#FFFFFF" stroke="#8A2BE2" strokeWidth="3" />
              <text x="14" y="4" fill="#4B0082" fontSize="11" fontWeight="bold">Central Secretariat ★</text>
            </g>

            {/* Red Fort Station */}
            <g transform="translate(635, 410)" className="cursor-pointer" onClick={() => setSelectedStation('Red Fort')}>
              <circle r="6" fill="#E50914" stroke="#FFFFFF" strokeWidth="2" />
              <text x="12" y="4" fill="#990000" fontSize="11" fontWeight="black">Red Fort (Lal Quila) ★</text>
            </g>

            {/* Jama Masjid Station */}
            <g transform="translate(635, 435)" className="cursor-pointer" onClick={() => setSelectedStation('Jama Masjid')}>
              <circle r="6" fill="#8A2BE2" stroke="#FFFFFF" strokeWidth="2" />
              <text x="12" y="4" fill="#4B0082" fontSize="10" fontWeight="bold">Jama Masjid ★</text>
            </g>

            {/* Qutub Minar Station */}
            <g transform="translate(520, 810)" className="cursor-pointer" onClick={() => setSelectedStation('Qutub Minar')}>
              <circle r="8" fill="#FFC700" stroke="#990000" strokeWidth="2" />
              <text x="14" y="4" fill="#990000" fontSize="11" fontWeight="extrabold">Qutub Minar ★</text>
            </g>

            {/* Hauz Khas (Yellow / Magenta) */}
            <g transform="translate(520, 730)" className="cursor-pointer" onClick={() => setSelectedStation('Hauz Khas')}>
              <circle r="9" fill="#FFFFFF" stroke="#D10074" strokeWidth="3" />
              <text x="-75" y="16" fill="#900040" fontSize="11" fontWeight="bold">Hauz Khas</text>
            </g>

            {/* Netaji Subhash Place (Red / Pink) */}
            <g transform="translate(320, 370)" className="cursor-pointer" onClick={() => setSelectedStation('Netaji Subhash Place')}>
              <circle r="9" fill="#FFFFFF" stroke="#FF69B4" strokeWidth="3" />
              <text x="-125" y="-10" fill="#333333" fontSize="10" fontWeight="bold">Netaji Subhash Place</text>
            </g>

            {/* Inderlok (Red / Green Interchange) */}
            <g transform="translate(440, 370)" className="cursor-pointer" onClick={() => setSelectedStation('Inderlok')}>
              <circle r="9" fill="#FFFFFF" stroke="#008000" strokeWidth="3" />
              <circle r="4" fill="#E50914" />
              <text x="-25" y="-14" fill="#006000" fontSize="11" fontWeight="bold">Inderlok</text>
            </g>

            {/* Ashok Park Main (Green Main & Branch Junction) */}
            <g transform="translate(380, 410)" className="cursor-pointer" onClick={() => setSelectedStation('Ashok Park Main')}>
              <circle r="7" fill="#FFFFFF" stroke="#008000" strokeWidth="3" />
              <text x="12" y="4" fill="#006000" fontSize="10" fontWeight="bold">Ashok Park Main</text>
            </g>

            {/* Punjabi Bagh West (Green / Pink Interchange) */}
            <g transform="translate(320, 440)" className="cursor-pointer" onClick={() => setSelectedStation('Punjabi Bagh West')}>
              <circle r="8" fill="#FFFFFF" stroke="#FF69B4" strokeWidth="3" />
              <circle r="3" fill="#008000" />
              <text x="-115" y="16" fill="#006000" fontSize="10" fontWeight="bold">Punjabi Bagh West</text>
            </g>

            {/* Kirti Nagar (Blue / Green Interchange) */}
            <g transform="translate(500, 520)" className="cursor-pointer" onClick={() => setSelectedStation('Kirti Nagar')}>
              <circle r="8" fill="#FFFFFF" stroke="#0058BC" strokeWidth="3" />
              <circle r="3" fill="#008000" />
              <text x="-65" y="-12" fill="#003B80" fontSize="10" fontWeight="bold">Kirti Nagar</text>
            </g>

            {/* BOTTOM LEFT OPERATIVE LINES TABLE */}
            <g transform="translate(30, 680)">
              <rect width="255" height="220" rx="4" fill="#FFFDF8" stroke="#D4C097" strokeWidth="1.5" />
              <rect width="255" height="20" fill="#F0E6D2" stroke="#D4C097" strokeWidth="1" />
              <text x="10" y="14" fill="#5A2D0C" fontSize="10" fontWeight="extrabold">Operative Lines</text>
              <text x="160" y="14" fill="#5A2D0C" fontSize="9" fontWeight="bold">Length(Km)</text>
              <text x="215" y="14" fill="#5A2D0C" fontSize="9" fontWeight="bold">Stations</text>

              {[
                { name: 'Red Line', color: '#E50914', len: '34.5', st: '29' },
                { name: 'Yellow Line', color: '#FFC700', len: '49.0', st: '37' },
                { name: 'Blue Line', color: '#0058BC', len: '56.1', st: '50' },
                { name: 'Green Line', color: '#008000', len: '28.8', st: '24' },
                { name: 'Violet Line', color: '#8A2BE2', len: '46.3', st: '34' },
                { name: 'Pink Line', color: '#FF69B4', len: '59.2', st: '38' },
                { name: 'Magenta Line', color: '#D10074', len: '37.5', st: '25' },
                { name: 'Airport Express', color: '#FF8C00', len: '22.7', st: '06' },
                { name: 'Aqua Line', color: '#00C8C8', len: '29.7', st: '21' },
                { name: 'Rapid Metro', color: '#9333EA', len: '11.7', st: '11' },
              ].map((line, idx) => (
                <g key={line.name} transform={`translate(0, ${22 + idx * 19})`}>
                  <rect x="8" y="4" width="12" height="10" fill={line.color} rx="2" />
                  <text x="26" y="12" fill="#2A1506" fontSize="9" fontWeight="bold">{line.name}</text>
                  <text x="170" y="12" fill="#5A2D0C" fontSize="9">{line.len}</text>
                  <text x="225" y="12" fill="#5A2D0C" fontSize="9">{line.st}</text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>

      {/* Selected station popup modal */}
      {selectedStation && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 bg-[#FFFDF8] border-2 border-[#D4C097] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3">
          <MapPin className="w-5 h-5 text-amber-700 shrink-0" />
          <div>
            <div className="font-extrabold text-sm text-[#5A2D0C]">{selectedStation}</div>
            <div className="text-xs text-[#8C5828]">Major Interchange / Heritage Station</div>
          </div>
          <button
            onClick={() => setSelectedStation(null)}
            className="ml-2 text-xs bg-[#F0E6D2] hover:bg-[#E2D5B5] px-2.5 py-1 rounded-full text-[#5A2D0C] font-bold cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};
