import { useEffect, useState } from 'react';

// Devuelve el valor recién después de que deja de cambiar por `ms` milisegundos
export function useDebounce(valor, ms = 400) {
  const [debounced, setDebounced] = useState(valor);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(valor), ms);
    return () => clearTimeout(t);
  }, [valor, ms]);
  return debounced;
}
