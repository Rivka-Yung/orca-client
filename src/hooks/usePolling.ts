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
export function usePolling<T>(
  fetchFunction: () => Promise<T>,
  options: PollingOptions = {}
): PollingResult<T> {
  const {
    interval = 20000, // Default 20 seconds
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

  // Manual refresh function - removed fetchFunction from dependencies
  const refresh = useCallback(async () => {
    
    if (!isMountedRef.current) {
      return;
    }
    
    // Allow initial fetch even when paused, but skip subsequent fetches
    if (isPaused && dataRef.current !== null) {
      // Ensure loading state is false when skipping due to pause
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Use the current fetchFunction from ref to avoid stale closures
      const newData = await fetchFunctionRef.current();
      
      if (isMountedRef.current) {
        setData(newData);
        setLastUpdated(new Date());
        retryCountRef.current = 0; // Reset retry count on success
      } else {
      }
    } catch (err) {
      if (isMountedRef.current) {
        const errorObj = err as Error;
        setError(errorObj);
        
        // Retry logic - avoid circular dependency
        if (retryOnError && retryCountRef.current < maxRetries) {
          retryCountRef.current += 1;
          
          // Use separate retry function to avoid circular dependency
          retryTimeoutRef.current = setTimeout(async () => {
            if (isMountedRef.current && retryCountRef.current <= maxRetries) {
              // Direct retry call without depending on refresh function
              try {
                setIsLoading(true);
                const retryData = await fetchFunctionRef.current();
                if (isMountedRef.current) {
                  setData(retryData);
                  setLastUpdated(new Date());
                  retryCountRef.current = 0;
                }
              } catch (retryErr) {
                if (isMountedRef.current) {
                  setError(retryErr as Error);
                }
              } finally {
                if (isMountedRef.current) {
                  setIsLoading(false);
                }
              }
            }
          }, 2000 * retryCountRef.current); // Exponential backoff
        }
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      } else {
      }
    }
  }, [isPaused, retryOnError, maxRetries]); // Use refs to avoid dependency issues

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
        // Only refresh when tab becomes visible if we have data already
        // This prevents loading state conflicts on initial load
        if (dataRef.current !== null) {
          refresh();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refresh, pauseOnBlur]);

  // Main polling effect
  useEffect(() => {
    // Initial fetch
    if (immediate) {
      refresh();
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
    };
  }, [refresh, interval, immediate, isPaused, pauseOnBlur]);

  // Mount/unmount tracking
  useEffect(() => {
    isMountedRef.current = true;
    
    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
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