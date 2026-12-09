import { useCallback, useEffect, useRef, useState } from 'react';

// Ejecuta una función asíncrona al montar (o cuando cambian las dependencias)
// y expone { data, cargando, error, recargar }.
export function useFetch(fn, deps = []) {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  const ejecutar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      setData(await fnRef.current());
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { ejecutar(); }, [ejecutar]);

  return { data, cargando, error, recargar: ejecutar };
}
