import { Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePublicaciones } from '../hooks/usePublicaciones';
import { alertaError } from '../utils/alertas';

// Botón de corazón. Sin sesión redirige (programáticamente) al login.
export default function FavoritoBtn({ publicacionId, conTexto = false }) {
  const { estaLogueado, esFavorito, toggleFavorito } = usePublicaciones();
  const navigate = useNavigate();
  const location = useLocation();
  const activo = esFavorito(publicacionId);

  const handleClick = async (e) => {
    e.preventDefault();
    if (!estaLogueado) {
      navigate('/login', { state: { from: location } });
      return;
    }
    try {
      await toggleFavorito(publicacionId);
    } catch (err) {
      alertaError(err.message);
    }
  };

  return (
    <Button
      variant={activo ? 'danger' : 'outline-danger'}
      size="sm"
      onClick={handleClick}
      aria-pressed={activo}
      aria-label={activo ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      {activo ? '♥' : '♡'}{conTexto && (activo ? ' Quitar de favoritos' : ' Agregar a favoritos')}
    </Button>
  );
}
