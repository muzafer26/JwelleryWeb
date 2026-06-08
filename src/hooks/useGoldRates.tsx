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

const API_KEY = 'goldapi-41e0ac06608940c9faba03549e1a59d9-io';
const REFRESH_MS = 5 * 60 * 1000; // 5 minutes

const GoldRatesContext = createContext<GoldRates>({
  ...FALLBACK, isLive: false,
});

export function useGoldRates() {
  return useContext(GoldRatesContext);
}

export function GoldRatesProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<GoldRates>({ ...FALLBACK, isLive: false });

  const fetchRates = useCallback(async () => {
    try {
      const res = await fetch('https://www.goldapi.io/api/XAU/INR', {
        headers: { 'x-access-token': API_KEY },
      });
      if (!res.ok) throw new Error('Gold API error');
      const data = await res.json();

      if (data.price_gram_24k) {
        const spot24k = data.price_gram_24k;
        // Indian duty + cess ~15% premium
        const landed24k = spot24k * 1.15;
        // 3% GST
        const retail24k = Math.round(landed24k * 1.03);
        const retail22k = Math.round(retail24k * 0.916);
        const retail18k = Math.round(retail24k * 0.750);

        // Fetch silver
        let silver = FALLBACK.silver999;
        try {
          const sRes = await fetch('https://www.goldapi.io/api/XAG/INR', {
            headers: { 'x-access-token': API_KEY },
          });
          if (sRes.ok) {
            const sData = await sRes.json();
            if (sData.price_gram_24k) {
              silver = Math.round(sData.price_gram_24k * 1.15 * 1.03);
            }
          }
        } catch { /* use fallback silver */ }

        setRates({
          gold24k: retail24k,
          gold22k: retail22k,
          gold18k: retail18k,
          silver999: silver,
          lastUpdated: new Date().toISOString(),
          isLive: true,
        });
      }
    } catch {
      // Keep fallback rates
      setRates(prev => ({ ...prev, isLive: false }));
    }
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
