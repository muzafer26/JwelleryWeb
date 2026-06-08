import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { GOLD_RATES as FALLBACK } from '@/data/businessInfo';

export interface GoldRates {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver999: number;
  lastUpdated: string;
  isLive: boolean;
}

const REFRESH_MS = 10 * 60 * 1000; // Refresh every 10 minutes
const CACHE_KEY = 'npj_gold_rates';
const CACHE_TTL = 30 * 60 * 1000; // Cache valid for 30 minutes

const GoldRatesContext = createContext<GoldRates>({
  ...FALLBACK, isLive: false,
});

export function useGoldRates() {
  return useContext(GoldRatesContext);
}

function getCachedRates(): GoldRates | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const parsed = JSON.parse(cached);
    if (Date.now() - parsed.timestamp < CACHE_TTL) {
      return { ...parsed.rates, isLive: true };
    }
  } catch { /* ignore */ }
  return null;
}

function setCachedRates(rates: GoldRates) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      rates,
      timestamp: Date.now(),
    }));
  } catch { /* ignore */ }
}

export function GoldRatesProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<GoldRates>(() => {
    return getCachedRates() || { ...FALLBACK, isLive: false };
  });

  const fetchRates = useCallback(async () => {
    // Try multiple free APIs in sequence
    const sources = [
      fetchFromMetalPrice,
      fetchFromGoldAPI,
    ];

    for (const source of sources) {
      try {
        const result = await source();
        if (result) {
          const liveRates: GoldRates = {
            ...result,
            lastUpdated: new Date().toISOString(),
            isLive: true,
          };
          setRates(liveRates);
          setCachedRates(liveRates);
          return;
        }
      } catch { /* try next source */ }
    }
    // All sources failed — keep existing (cached or fallback)
  }, []);

  useEffect(() => {
    fetchRates();
    const id = setInterval(fetchRates, REFRESH_MS);
    return () => clearInterval(id);
  }, [fetchRates]);

  return (
    <GoldRatesContext.Provider value={rates}>
      {children}
    </GoldRatesContext.Provider>
  );
}

// Source 1: Metal Price API (generous free tier)
async function fetchFromMetalPrice(): Promise<Omit<GoldRates, 'lastUpdated' | 'isLive'> | null> {
  const res = await fetch('https://api.metalpriceapi.com/v1/latest?api_key=demo&base=INR&currencies=XAU,XAG', {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.rates?.XAU && data.rates?.XAG) {
    // API returns INR per troy ounce, convert to grams
    const gold24kPerGram = Math.round(1 / data.rates.XAU / 31.1035);
    const silver999PerGram = Math.round(1 / data.rates.XAG / 31.1035);
    return {
      gold24k: gold24kPerGram,
      gold22k: Math.round(gold24kPerGram * 0.916),
      gold18k: Math.round(gold24kPerGram * 0.750),
      silver999: silver999PerGram,
    };
  }
  return null;
}

// Source 2: GoldAPI.io (50 free/month — backup only)
async function fetchFromGoldAPI(): Promise<Omit<GoldRates, 'lastUpdated' | 'isLive'> | null> {
  const res = await fetch('https://www.goldapi.io/api/XAU/INR', {
    headers: { 'x-access-token': 'goldapi-41e0ac06608940c9faba03549e1a59d9-io' },
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (data.price_gram_24k) {
    const spot24k = data.price_gram_24k;
    const landed24k = spot24k * 1.15; // Indian duty + cess
    const retail24k = Math.round(landed24k * 1.03); // GST
    
    let silver = FALLBACK.silver999;
    try {
      const sRes = await fetch('https://www.goldapi.io/api/XAG/INR', {
        headers: { 'x-access-token': 'goldapi-41e0ac06608940c9faba03549e1a59d9-io' },
        signal: AbortSignal.timeout(5000),
      });
      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.price_gram_24k) silver = Math.round(sData.price_gram_24k * 1.15 * 1.03);
      }
    } catch { /* use fallback silver */ }

    return {
      gold24k: retail24k,
      gold22k: Math.round(retail24k * 0.916),
      gold18k: Math.round(retail24k * 0.750),
      silver999: silver,
    };
  }
  return null;
}
