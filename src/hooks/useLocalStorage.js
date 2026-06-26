import { useState, useEffect } from 'react';

/**
 * A custom React hook to synchronize a state variable with browser localStorage.
 * Handles lazy loading and safe JSON serialization.
 * 
 * @param {string} key - The localStorage key name
 * @param {*} initialValue - The initial fallback value
 * @returns {[*, Function]} - State value and state setter function
 */
export function useLocalStorage(key, initialValue) {
  // Lazy state initialization to read from disk only on mount
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return initialValue;
    }
  });

  // Keep localStorage in sync with hook state mutations
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [key, value]);

  return [value, setValue];
}
