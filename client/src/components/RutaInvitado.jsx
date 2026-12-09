import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Login y registro no tienen sentido con sesión iniciada: manda al perfil
export default function RutaInvitado() {
  const { estaLogueado } = useAuth();
  return estaLogueado ? <Navigate to="/perfil" replace /> : <Outlet />;
}
