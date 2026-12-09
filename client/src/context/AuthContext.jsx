import { useCallback, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/recursos';
import { AuthContext } from './contexts';

const CLAVE = 'artelocal_sesion';

// Variable de sesión del Hito 1: { usuario: { id, nombre, email }, token }
const leerSesion = () => {
  try {
    return JSON.parse(localStorage.getItem(CLAVE));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(leerSesion);

  useEffect(() => {
    try {
      if (sesion) localStorage.setItem(CLAVE, JSON.stringify(sesion));
      else localStorage.removeItem(CLAVE);
    } catch { /* sin localStorage la sesión dura mientras la pestaña esté abierta */ }
  }, [sesion]);

  const login = useCallback(async (email, password) => {
    const { token, usuario } = await authService.login(email, password);
    setSesion({ token, usuario });
    return usuario;
  }, []);

  const registrar = useCallback((datos) => authService.registro(datos), []);

  const logout = useCallback(() => setSesion(null), []);

  const actualizarPerfil = useCallback(async (datos) => {
    const actualizado = await authService.actualizarPerfil(sesion.token, datos);
    setSesion((s) => ({ ...s, usuario: { ...s.usuario, nombre: actualizado.nombre } }));
    return actualizado;
  }, [sesion]);

  const value = useMemo(() => ({
    sesion,
    usuario: sesion?.usuario ?? null,
    token: sesion?.token ?? null,
    estaLogueado: Boolean(sesion),
    login, registrar, logout, actualizarPerfil,
  }), [sesion, login, registrar, logout, actualizarPerfil]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
