// usePolling.ts
import { useState, useEffect, useRef, useCallback } from 'react';

interface PollingOptions {
  interval?: number;
  immediate?: boolean;
  pauseOnBlur?: boolean;
  retryOnError?: boolean;
  maxRetries?: number;
}

interface PollingResult<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
  refresh: () => void;
  lastUpdated: Date | null;
  isPaused: boolean;
}

/**
 * Generic polling hook for real-time data updates
 * @param fetchFunction - Async function that returns the data
 * @param options - Polling configuration options
 */
export function usePolling<T>(fetchFunction: () => Promise<T>, options: PollingOptions = {}): PollingResult<T> {
  const {
    interval = 20000,
    immediate = true,
    pauseOnBlur = true,
    retryOnError = true,
    maxRetries = 3
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const retryCountRef = useRef<number>(0);
  const isMountedRef = useRef<boolean>(true);
  const fetchFunctionRef = useRef(fetchFunction);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dataRef = useRef(data);

  // Update refs when values change
  fetchFunctionRef.current = fetchFunction;
  dataRef.current = data;

  const refresh = useCallback(async (isInitial = false) => { // Added isInitial flag
    if (!isMountedRef.current) {
      return;
    }

    // Allow initial fetch even when paused, but skip subsequent fetches
    if (isPaused && dataRef.current !== null && !isInitial) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const newData = await fetchFunctionRef.current();

      if (isMountedRef.current) {
        setData(newData);
        setLastUpdated(new Date());
        retryCountRef.current = 0;
      }
    } catch (err) {
      if (isMountedRef.current) {
        const errorObj = err as Error;
        setError(errorObj);

        if (retryOnError && retryCountRef.current < maxRetries) {
          retryCountRef.current += 1;
          retryTimeoutRef.current = setTimeout(async () => {
            if (isMountedRef.current) {
              refresh(); // Recursively call refresh to retry
            }
          }, 2000 * retryCountRef.current);
        }
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [isPaused, retryOnError, maxRetries]); // dependencies for refresh

  // Handle document visibility change
  useEffect(() => {
    if (!pauseOnBlur) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsPaused(true);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      } else {
        setIsPaused(false);
        // Only refresh when tab becomes visible if we have data already or it's an immediate fetch
        if (dataRef.current !== null || immediate) {
          refresh(true); // Pass true for initial fetch on visibility change
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refresh, pauseOnBlur, immediate]); // Add immediate to dependencies

  // Main polling effect
  useEffect(() => {
    // Initial fetch
    if (immediate) {
      refresh(true); // Pass true for initial fetch
    }

    // Set up polling interval
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        if (!document.hidden || !pauseOnBlur) {
          refresh();
        }
      }, interval);
    }

    // Cleanup
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, [refresh, interval, immediate, isPaused, pauseOnBlur]);

  // Mount/unmount tracking
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  return {
    data,
    isLoading,
    error,
    refresh,
    lastUpdated,
    isPaused
  };
}