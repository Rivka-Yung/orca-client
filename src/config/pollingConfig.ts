/**
 * Centralized configuration for polling intervals across the application
 */

export const POLLING_INTERVALS = {
  // Dashboard components - frequent updates for real-time monitoring
  DASHBOARD_GRID: 20000,        // 20 seconds - Manager dashboard grid
  SKIPPER_DASHBOARD: 15000,     // 15 seconds - Skipper dashboard (more critical)
  
  // Booking and order components - moderate updates
  SAIL_DETAILS: 30000,          // 30 seconds - Sail details page
  CREATE_ORDER: 60000,          // 60 seconds - Create order page (less frequent)
  
  // General data - less frequent updates
  METADATA: 300000,             // 5 minutes - System metadata (boats, activities, etc.)
  USER_DATA: 120000,            // 2 minutes - User information
  
  // Settings and static data - minimal updates
  SETTINGS: 600000,             // 10 minutes - Application settings
} as const;

export const POLLING_DEFAULTS = {
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY_BASE: 2000,       // Base delay for exponential backoff (2 seconds)
  PAUSE_ON_BLUR: true,          // Pause polling when tab is not visible
  IMMEDIATE_FETCH: true,        // Fetch data immediately when component mounts
} as const;

/**
 * Get polling configuration for a specific component
 */
export function getPollingConfig(component: keyof typeof POLLING_INTERVALS) {
  return {
    interval: POLLING_INTERVALS[component],
    pauseOnBlur: POLLING_DEFAULTS.PAUSE_ON_BLUR,
    immediate: POLLING_DEFAULTS.IMMEDIATE_FETCH,
    retryOnError: true,
    maxRetries: POLLING_DEFAULTS.RETRY_ATTEMPTS,
  };
}

/**
 * Development vs Production intervals
 * In development, you might want faster polling for testing
 */
export function getEnvironmentInterval(baseInterval: number): number {
  // if (process.env.NODE_ENV === 'development') {
  //   // In development, poll 2x faster for better testing experience
  //   return Math.max(baseInterval / 2, 5000); // Minimum 5 seconds
  // }
  return baseInterval;
}