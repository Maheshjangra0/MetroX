import { collection, doc, setDoc, getDocs, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { RAW_DELHI_STATIONS } from '../data/metroData';
import { Station } from '../types';

export interface NetworkMetricsData {
  id: string;
  totalLines: string;
  dmrcStationsCount: number;
  totalNcrStationsCount: number;
  totalRouteLengthKm: number;
  updatedAt: string;
}

export const METRO_NETWORK_METRICS: NetworkMetricsData = {
  id: 'metro_summary',
  totalLines: '10 Primary Lines + 1 Airport Express Line',
  dmrcStationsCount: 271,
  totalNcrStationsCount: 303,
  totalRouteLengthKm: 416,
  updatedAt: new Date().toISOString(),
};

const STATIONS_COLLECTION = 'stations';
const METRICS_COLLECTION = 'networkMetrics';

/**
 * Seed or update station data in Firestore
 */
export async function syncStationsToFirestore(): Promise<void> {
  // Static metro data and metrics are available locally in RAW_DELHI_STATIONS and METRO_NETWORK_METRICS.
  // Skipping startup setDoc writes to conserve Firestore free tier write quota.
  return;
}

/**
 * Fetch all stations from Firestore with local fallback
 */
export async function fetchStationsFromFirestore(): Promise<Station[]> {
  try {
    const snapshot = await getDocs(collection(db, STATIONS_COLLECTION));
    if (snapshot.empty) {
      // Seed if empty
      await syncStationsToFirestore();
      return RAW_DELHI_STATIONS;
    }

    const stations: Station[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: data.id || docSnap.id,
        name: data.name,
        lines: data.lines || [],
        isInterchange: data.isInterchange || false,
        code: data.code,
      };
    });

    return stations.length > 0 ? stations : RAW_DELHI_STATIONS;
  } catch (error) {
    console.warn('Falling back to local station data due to Firestore read notice:', error);
    return RAW_DELHI_STATIONS;
  }
}

/**
 * Real-time subscription to network metrics in Firestore
 */
export function subscribeNetworkMetrics(
  callback: (metrics: NetworkMetricsData) => void
): () => void {
  const metricRef = doc(db, METRICS_COLLECTION, METRO_NETWORK_METRICS.id);

  const unsubscribe = onSnapshot(
    metricRef,
    (docSnap) => {
      if (docSnap.exists()) {
        callback(docSnap.data() as NetworkMetricsData);
      } else {
        callback(METRO_NETWORK_METRICS);
      }
    },
    (error) => {
      console.warn('Metrics onSnapshot notice:', error?.message || error);
      callback(METRO_NETWORK_METRICS);
    }
  );

  return unsubscribe;
}
