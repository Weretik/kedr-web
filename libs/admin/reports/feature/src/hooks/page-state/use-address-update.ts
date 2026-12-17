import { useSearchParams } from 'react-router-dom';

/**
 * Writes several address values in one step: React Router does not chain two functional updates
 * made in the same event, so two `useAddressValue` setters would keep only the last one. `null`
 * leaves a value out (its default).
 */
export function useAddressUpdate() {
  const [, setParams] = useSearchParams();
  return (values: Record<string, string | null>) =>
    setParams(
      (current) => {
        const address = new URLSearchParams(current);
        Object.entries(values).forEach(([name, value]) =>
          value === null ? address.delete(name) : address.set(name, value),
        );
        return address;
      },
      { replace: true },
    );
}
