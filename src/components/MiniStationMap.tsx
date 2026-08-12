import React, { useState, useRef, useEffect } from 'react';
import { StationDetail, Landmark, MetroLineId } from '../types';
import { METRO_LINES } from '../data/metroData';
import {
  Plus,
  Minus,
  RotateCcw,
  Navigation,
  MapPin,
  Maximize2,
  Minimize2,
  Footprints,
  ShoppingBag,
  Building2,
  Building,
  Hospital,
  Train,
  GraduationCap,
  Trees,
  Crosshair,
  Layers
} from 'lucide-react';

interface MiniStationMapProps {
  station: StationDetail;
  selectedLandmark?: Landmark | null;
  onSelectLandmark?: (landmark: Landmark) => void;
}

export const MiniStationMap: React.FC<MiniStationMapProps> = ({
  station,
  selectedLandmark: selectedLandmarkProp,
  onSelectLandmark,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(
    selectedLandmarkProp || station.landmarks[0] || null
  );
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'landmarks' | 'lines'>('all');

  const containerRef = useRef<HTMLDivElement>(null);

  // Sync state when selected landmark prop changes or station changes
  useEffect(() => {
    const lm = selectedLandmarkProp || station.landmarks[0] || null;
    setSelectedLandmark(lm);
    if (lm) {
      setPan({
        x: -lm.xOffset * 3.5 * zoom,
        y: -lm.yOffset * 3.5 * zoom,
      });
    } else {
      setPan({ x: 0, y: 0 });
    }
  }, [selectedLandmarkProp, station.id]);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 2.2));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleReset = () => {
    setZoom(1);
    if (selectedLandmark) {
      setPan({
        x: -selectedLandmark.xOffset * 3.5,
        y: -selectedLandmark.yOffset * 3.5,
      });
    } else {
      setPan({ x: 0, y: 0 });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getCategoryIcon = (category: Landmark['category']) => {
    switch (category) {
      case 'Shopping':
        return <ShoppingBag className="w-3.5 h-3.5 text-amber-500" />;
      case 'Monument':
        return <Building2 className="w-3.5 h-3.5 text-rose-500" />;
      case 'Hospital':
        return <Hospital className="w-3.5 h-3.5 text-red-500" />;
      case 'Transport':
        return <Train className="w-3.5 h-3.5 text-blue-500" />;
      case 'University':
        return <GraduationCap className="w-3.5 h-3.5 text-purple-500" />;
      case 'Park':
        return <Trees className="w-3.5 h-3.5 text-emerald-500" />;
      default:
        return <Building className="w-3.5 h-3.5 text-gray-500" />;
    }
  };

  // Helper for line color hex
  const getLineHex = (lineId: MetroLineId) => {
    return METRO_LINES[lineId]?.color || '#007AFF';
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#1A1C20] text-white border border-gray-800 transition-all duration-300 shadow-lg ${
        isExpanded ? 'h-[480px] md:h-[540px]' : 'h-[320px]'
      }`}
    >
      {/* Map Header & Controls Bar */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
        {/* Title & Coordinates Badge */}
        <div className="pointer-events-auto bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-semibold text-gray-200">{station.name} Station</span>
          <span className="text-gray-400 font-mono text-[10px]">
            {station.coordinates.lat.toFixed(4)}°N, {station.coordinates.lng.toFixed(4)}°E
          </span>
        </div>

        {/* Action Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? 'Collapse Map' : 'Expand Map'}
            className="p-2 rounded-full bg-black/75 backdrop-blur-md text-gray-200 hover:text-white hover:bg-black/90 border border-white/10 transition"
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Floating View Filter Pills */}
      <div className="absolute top-12 left-3 z-20 flex items-center gap-1.5 pointer-events-auto mt-1">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-2.5 py-1 text-[11px] rounded-full font-medium transition ${
            activeFilter === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-black/60 backdrop-blur-md text-gray-300 hover:bg-black/80'
          }`}
        >
          All Layers
        </button>
        <button
          onClick={() => setActiveFilter('landmarks')}
          className={`px-2.5 py-1 text-[11px] rounded-full font-medium transition ${
            activeFilter === 'landmarks'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-black/60 backdrop-blur-md text-gray-300 hover:bg-black/80'
          }`}
        >
          Landmarks
        </button>
        <button
          onClick={() => setActiveFilter('lines')}
          className={`px-2.5 py-1 text-[11px] rounded-full font-medium transition ${
            activeFilter === 'lines'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-black/60 backdrop-blur-md text-gray-300 hover:bg-black/80'
          }`}
        >
          Lines
        </button>
      </div>

      {/* Zoom / Reset Controls Stack */}
      <div className="absolute right-3 top-16 z-20 flex flex-col gap-1.5 pointer-events-auto">
        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="p-2 rounded-xl bg-black/75 backdrop-blur-md text-gray-200 hover:text-white hover:bg-black/90 border border-white/10 shadow transition"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="p-2 rounded-xl bg-black/75 backdrop-blur-md text-gray-200 hover:text-white hover:bg-black/90 border border-white/10 shadow transition"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          onClick={handleReset}
          title="Recenter Station"
          className="p-2 rounded-xl bg-black/75 backdrop-blur-md text-gray-200 hover:text-white hover:bg-black/90 border border-white/10 shadow transition"
        >
          <Crosshair className="w-4 h-4" />
        </button>
      </div>

      {/* Interactive Map Canvas Wrapper */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className={`w-full h-full cursor-grab active:cursor-grabbing select-none relative bg-[#131518] overflow-hidden`}
      >
        {/* Transformable Canvas Container */}
        <div
          className="w-full h-full absolute inset-0 flex items-center justify-center transition-transform ease-out duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* Map Grid Background Pattern */}
          <svg className="absolute inset-0 w-[1200px] h-[1200px] opacity-20 pointer-events-none" style={{ left: '-300px', top: '-300px' }}>
            <defs>
              <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4A5568" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gridPattern)" />
          </svg>

          {/* City Road Network Vector Graphic */}
          <svg className="absolute w-[800px] h-[800px] pointer-events-none opacity-40">
            {/* Major Highways */}
            <path d="M 0 400 Q 300 380 800 420" stroke="#2D3748" strokeWidth="16" fill="none" />
            <path d="M 400 0 Q 380 400 420 800" stroke="#2D3748" strokeWidth="16" fill="none" />
            <path d="M 100 100 L 700 700" stroke="#1A202C" strokeWidth="10" fill="none" />

            {/* City Park Polygon */}
            <path
              d="M 120 180 Q 220 140 280 220 Q 240 300 160 280 Z"
              fill="#064E3B"
              opacity="0.35"
              stroke="#047857"
              strokeWidth="1"
            />
          </svg>

          {/* Metro Lines Tracks passing through Station */}
          {(activeFilter === 'all' || activeFilter === 'lines') && (
            <svg className="absolute w-[800px] h-[800px] pointer-events-none z-0">
              {station.lines.map((lineId, idx) => {
                const hexColor = getLineHex(lineId);
                // Angle variations for multiple lines passing station center
                const angle = (idx * 60 - 30) * (Math.PI / 180);
                const x1 = 400 + Math.cos(angle) * 380;
                const y1 = 400 + Math.sin(angle) * 380;
                const x2 = 400 - Math.cos(angle) * 380;
                const y2 = 400 - Math.sin(angle) * 380;

                return (
                  <g key={lineId}>
                    {/* Line Shadow */}
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#000000"
                      strokeWidth="10"
                      strokeLinecap="round"
                      opacity="0.5"
                    />
                    {/* Line Core Track */}
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={hexColor}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Dotted Walk Route from Station Pin to Selected Landmark */}
          {selectedLandmark && (
            <svg className="absolute w-[800px] h-[800px] pointer-events-none z-10">
              <line
                x1={400}
                y1={400}
                x2={400 + selectedLandmark.xOffset * 4}
                y2={400 + selectedLandmark.yOffset * 4}
                stroke="#007AFF"
                strokeWidth="3"
                strokeDasharray="6 6"
                className="animate-pulse"
              />
            </svg>
          )}

          {/* CENTER: Main Metro Station Pin Marker */}
          <div className="absolute z-30 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
            {/* Radar Pulsing Ring */}
            <div className="absolute w-16 h-16 rounded-full border border-blue-500/60 animate-ping opacity-75" />
            <div className="absolute w-24 h-24 rounded-full bg-blue-500/10 border border-blue-500/30 animate-pulse" />

            {/* Station Icon Badge */}
            <div className="relative group cursor-pointer shadow-2xl">
              <div className="p-2.5 rounded-full bg-gradient-to-tr from-blue-700 to-blue-500 text-white ring-4 ring-white/20 shadow-xl flex items-center justify-center">
                <Train className="w-5 h-5 text-white" />
              </div>

              {/* Station Label Floating Box */}
              <div className="mt-1 px-3 py-1 rounded-full bg-black/90 backdrop-blur-md border border-white/20 text-white font-bold text-xs whitespace-nowrap shadow-lg flex items-center gap-1.5">
                <span>{station.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>

          {/* CITY LANDMARK PINS around station */}
          {(activeFilter === 'all' || activeFilter === 'landmarks') &&
            station.landmarks.map((lm) => {
              const isSelected = selectedLandmark?.id === lm.id;
              const posX = 400 + lm.xOffset * 4;
              const posY = 400 + lm.yOffset * 4;

              return (
                <div
                  key={lm.id}
                  style={{
                    left: `${posX}px`,
                    top: `${posY}px`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLandmark(lm);
                    setPan({
                      x: -lm.xOffset * 3.5 * zoom,
                      y: -lm.yOffset * 3.5 * zoom,
                    });
                    if (onSelectLandmark) onSelectLandmark(lm);
                  }}
                  className="absolute z-20 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group pointer-events-auto"
                >
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs transition-all duration-200 shadow-md ${
                      isSelected
                        ? 'bg-blue-600 border-white text-white font-semibold ring-4 ring-blue-500/30 scale-110 z-30'
                        : 'bg-black/80 backdrop-blur-md border-gray-700 text-gray-200 hover:border-white hover:scale-105'
                    }`}
                  >
                    {getCategoryIcon(lm.category)}
                    <span className="whitespace-nowrap">{lm.name}</span>
                    <span className="text-[10px] opacity-80 pl-0.5 border-l border-white/20">
                      {lm.distanceText}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Selected Landmark Detail Card Overlay (Apple Style) */}
      {selectedLandmark && (
        <div className="absolute bottom-3 left-3 right-3 z-30 pointer-events-auto">
          <div className="bg-[#22252A]/95 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 shadow-2xl text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 shrink-0 mt-0.5">
                {getCategoryIcon(selectedLandmark.category)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-sm text-white">{selectedLandmark.name}</h4>
                  <span className="px-2 py-0.5 text-[10px] rounded-full bg-white/10 text-gray-300">
                    {selectedLandmark.category}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                  {selectedLandmark.description || `City landmark near ${station.name}`}
                </p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-blue-400">
                  <span className="flex items-center gap-1">
                    <Footprints className="w-3.5 h-3.5" />
                    {selectedLandmark.distanceText} ({selectedLandmark.walkMins} mins walk)
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-300">{selectedLandmark.direction} Gate Direction</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                const origin = encodeURIComponent(`${selectedLandmark.name}, near ${station.name} Metro Station`);
                const dest = encodeURIComponent(`${station.name} Metro Station`);
                const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&travelmode=walking`;
                window.open(mapsUrl, '_blank', 'noopener,noreferrer');
              }}
              className="w-full md:w-auto px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shrink-0 shadow-md cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 fill-current" />
              <span>Walk to {station.name} Metro</span>
            </button>
          </div>
        </div>
      )}

      {/* Scale & Compass Bar */}
      <div className="absolute bottom-3 left-3 z-10 pointer-events-none hidden md:block">
        <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] text-gray-400 flex items-center gap-2 border border-white/5">
          <div className="w-8 h-1 bg-white/60 rounded-full" />
          <span>100 m</span>
        </div>
      </div>
    </div>
  );
};
