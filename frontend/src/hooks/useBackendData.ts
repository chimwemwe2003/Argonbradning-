import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../lib/config';

export function useBackendData<T>(path: string, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchData() {
      try {
        const response = await fetch(`${API_BASE_URL}${path}`);
        if (!response.ok) throw new Error(`Failed to load ${path}`);
        const payload = (await response.json()) as T;
        if (active) {
          setData(payload);
          setError(null);
        }
      } catch (err) {
        console.error(err);
        if (active) {
          setError(err instanceof Error ? err.message : 'Unknown error');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchData();
    return () => {
      active = false;
    };
  }, [path]);

  return { data, loading, error };
}

