import { useNavigate } from 'react-router-dom';
import PublicacionForm from '../components/PublicacionForm';
import { usePublicaciones } from '../hooks/usePublicaciones';
import { alertaError, alertaExito } from '../utils/alertas';

export default function CrearPublicacion() {
  const { categorias, crearPublicacion } = usePublicaciones();
  const navigate = useNavigate();

  const handleSubmit = async (datos) => {
    try {
      await crearPublicacion(datos);
      await alertaExito('Publicación creada');
      navigate('/perfil');
    } catch (e) {
      alertaError(e.message);
    }
  };

  return (
    <>
      <h1 className="h3 mb-4">Nueva publicación</h1>
      <PublicacionForm categorias={categorias} textoBoton="Publicar" onSubmit={handleSubmit} />
    </>
  );
}
