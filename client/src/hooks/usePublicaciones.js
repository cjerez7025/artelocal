import { useContext } from 'react';
import { PublicacionesContext } from '../context/contexts';

export function usePublicaciones() {
  const ctx = useContext(PublicacionesContext);
  if (!ctx) throw new Error('usePublicaciones debe usarse dentro de <PublicacionesProvider>');
  return ctx;
}
