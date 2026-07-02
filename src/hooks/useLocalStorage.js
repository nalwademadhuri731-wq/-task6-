import { useState, useEffect } from 'react';

/**
 * Custom hook for persisting state to localStorage
 * @param {string} key - localStorage key
 * @param {any} initialValue - default value
 * @returns {[any, Function]} - [storedValue, setValue]
 */
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`useLocalStorage read error for key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      // Support functional updates
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`useLocalStorage write error for key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export default useLocalStorage;
