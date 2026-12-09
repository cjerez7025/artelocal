import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Protege las vistas privadas: sin sesión redirige a /login recordando a dónde iba
export default function RutaPrivada() {
  const { estaLogueado } = useAuth();
  const location = useLocation();
  return estaLogueado ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
}
