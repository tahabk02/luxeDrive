import { useState, useEffect } from "react";

interface UseDebounceOptions {
  delay?: number;
  leading?: boolean;
  trailing?: boolean;
}

export function useDebounce<T>(value: T, options: UseDebounceOptions = {}): T {
  const { delay = 500, leading = false, trailing = true } = options;

  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [isFirstCall, setIsFirstCall] = useState(true);

  useEffect(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    if (isFirstCall && leading) {
      setDebouncedValue(value);
      setIsFirstCall(false);
      return;
    }

    if (trailing) {
      const id = setTimeout(() => {
        setDebouncedValue(value);
        setIsFirstCall(false);
      }, delay);
      setTimeoutId(id);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [value, delay, leading, trailing]);

  return debouncedValue;
}

// Version simplifiée (par défaut)
export function useDebounceValue<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
