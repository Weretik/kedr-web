import { useEffect, useState } from 'react';

const delayMs = 300;

/** The value after typing pauses, so a search field does not send a request per key. */
export function useDelayedValue<T>(value: T): T {
  const [delayed, setDelayed] = useState(value);

  useEffect(() => {
    const timeout = window.setTimeout(() => setDelayed(value), delayMs);
    return () => window.clearTimeout(timeout);
  }, [value]);

  return delayed;
}
