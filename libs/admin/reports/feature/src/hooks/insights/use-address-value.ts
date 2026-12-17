import { useSearchParams } from 'react-router-dom';

/**
 * One choice of an insight page kept in the address (`subject`, `class`, `view`, `buyer`), so a
 * reload or a shared link opens the same view; the default is left out.
 */
export function useAddressValue<T extends string>(
  name: string,
  allowed: readonly T[],
  fallback: T,
): [T, (value: T) => void] {
  const [params, setParams] = useSearchParams();
  const raw = params.get(name);
  const value = allowed.includes(raw as T) ? (raw as T) : fallback;
  const set = (next: T) =>
    setParams(
      (current) => {
        const values = new URLSearchParams(current);
        if (next === fallback) values.delete(name);
        else values.set(name, next);
        return values;
      },
      { replace: true },
    );
  return [value, set];
}
