import { useEffect, useState } from 'react';

/**
 * Custom hook that returns `true` once the component has mounted.
 * Useful for avoiding hydration mismatches when rendering client-side only UI.
 */
export function useIsMounted() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return isMounted;
}
