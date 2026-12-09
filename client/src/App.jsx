import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import RutaInvitado from './components/RutaInvitado';
import RutaPrivada from './components/RutaPrivada';
import CrearPublicacion from './pages/CrearPublicacion';
import DetallePublicacion from './pages/DetallePublicacion';
import EditarPublicacion from './pages/EditarPublicacion';
import Galeria from './pages/Galeria';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Perfil from './pages/Perfil';
import Registro from './pages/Registro';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Vistas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/publicaciones" element={<Galeria />} />
        <Route path="/publicaciones/:id" element={<DetallePublicacion />} />
        <Route element={<RutaInvitado />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>

        {/* Vistas privadas: requieren sesión */}
        <Route element={<RutaPrivada />}>
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/publicaciones/nueva" element={<CrearPublicacion />} />
          <Route path="/publicaciones/:id/editar" element={<EditarPublicacion />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
