import React from 'react';
import { DELHI_STATIONS, RAW_DELHI_STATIONS, METRO_LINES } from '../data/metroData';
import { MetroLineId } from '../types';

export interface StationColorInfo {
  primaryColor: string;
  secondaryColor?: string;
  lines: MetroLineId[];
  isInterchange: boolean;
  bgStyle: React.CSSProperties;
  textClass: string;
  borderColor: string;
}

export function getStationColorInfo(stationName: string): StationColorInfo {
  if (!stationName) {
    return {
      primaryColor: '#0058BC',
      lines: ['Blue'],
      isInterchange: false,
      bgStyle: { backgroundColor: '#0058BC' },
      textClass: 'text-white',
      borderColor: '#0058BC',
    };
  }

  const norm = stationName.trim().toLowerCase();

  const st =
    DELHI_STATIONS.find(
      (s) => s.name.toLowerCase() === norm || s.id.toLowerCase() === norm
    ) ||
    RAW_DELHI_STATIONS.find(
      (s) => s.name.toLowerCase() === norm || s.id.toLowerCase() === norm
    );

  if (!st || !st.lines || st.lines.length === 0) {
    return {
      primaryColor: '#0058BC',
      lines: ['Blue'],
      isInterchange: false,
      bgStyle: { backgroundColor: '#0058BC' },
      textClass: 'text-white',
      borderColor: '#0058BC',
    };
  }

  const lines = st.lines;
  const line1 = METRO_LINES[lines[0]] || METRO_LINES.Blue;

  if (lines.length > 1) {
    const line2 = METRO_LINES[lines[1]] || line1;
    return {
      primaryColor: line1.color,
      secondaryColor: line2.color,
      lines,
      isInterchange: true,
      bgStyle: {
        background: `linear-gradient(135deg, ${line1.color} 0%, ${line2.color} 100%)`,
      },
      textClass: 'text-white',
      borderColor: line1.color,
    };
  }

  const isYellow = lines[0] === 'Yellow';
  return {
    primaryColor: line1.color,
    lines,
    isInterchange: false,
    bgStyle: { backgroundColor: line1.color },
    textClass: isYellow ? 'text-gray-900' : 'text-white',
    borderColor: line1.color,
  };
}
