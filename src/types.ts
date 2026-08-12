export type MetroLineId = 
  | 'Yellow' 
  | 'Blue' 
  | 'Violet' 
  | 'Red' 
  | 'Magenta' 
  | 'Pink' 
  | 'Green' 
  | 'Orange'
  | 'Grey'
  | 'Aqua'
  | 'Rapid';

export interface MetroLineInfo {
  id: MetroLineId;
  name: string;
  color: string;
  bgClass: string;
  textClass: string;
}

export interface Station {
  id: string;
  name: string;
  lines: MetroLineId[];
  isInterchange?: boolean;
  code?: string;
}

export interface JourneyStep {
  id: string;
  stationName: string;
  line: MetroLineId;
  direction?: string;
  actionText: string;
  subText?: string;
  stationCount?: number;
  durationMins?: number;
  walkMins?: number;
  isInterchange?: boolean;
  isStart?: boolean;
  isEnd?: boolean;
  intermediateStations?: string[];
}

export interface RouteResultData {
  fromStation: string;
  toStation: string;
  totalTimeMins: number;
  totalFare: number;
  totalStations: number;
  steps: JourneyStep[];
  smartCardFare?: number;
  sundayFare?: number;
  timeLimitMins?: number;
  estimatedDistanceKm?: number;
}

export interface RecentRoute {
  id: string;
  from: string;
  to: string;
  primaryLine: MetroLineId;
  durationMins: number;
  fare?: number;
  timestamp: number;
}

export interface FavoriteStation {
  id: string;
  name: string;
  stationName: string;
  iconName: string; // 'home' | 'work' | 'train' | 'star'
  hasBadge?: boolean;
}

export interface AppSettings {
  darkMode: boolean;
  notifications: boolean;
  language: 'English' | 'Hindi';
  offlineMapsSize: string;
}

export interface Landmark {
  id: string;
  name: string;
  category: 'Shopping' | 'Monument' | 'Hospital' | 'Transport' | 'University' | 'Park' | 'Office';
  distanceText: string;
  walkMins: number;
  direction: string;
  xOffset: number; // relative map grid percentage (-40 to +40)
  yOffset: number; // relative map grid percentage (-40 to +40)
  description?: string;
}

export interface StationFacility {
  id: string;
  name: string;
  icon: string;
  available: boolean;
}

export interface StationDetail extends Station {
  coordinates: { lat: number; lng: number };
  platforms: { number: number; destination: string; line: MetroLineId }[];
  landmarks: Landmark[];
  facilities: StationFacility[];
  parkingAvailable: boolean;
  gateCount: number;
  contactNumber?: string;
}

export type ActiveTab = 'home' | 'routes' | 'favorites' | 'settings';
