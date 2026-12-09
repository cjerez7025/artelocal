import { Link, useNavigate, useParams } from 'react-router-dom';
import Cargando from '../components/Cargando';
import PublicacionForm from '../components/PublicacionForm';
import { useFetch } from '../hooks/useFetch';
import { usePublicaciones } from '../hooks/usePublicaciones';
import { publicacionesService } from '../services/recursos';
import { alertaError, alertaExito } from '../utils/alertas';

export default function EditarPublicacion() {
  const { id } = useParams();
  const { categorias, actualizarPublicacion } = usePublicaciones();
  const navigate = useNavigate();
  const { data: p, cargando, error } = useFetch(() => publicacionesService.obtener(id), [id]);

  const handleSubmit = async (datos) => {
    try {
      await actualizarPublicacion(id, datos);
      await alertaExito('Publicación actualizada');
      navigate('/perfil');
    } catch (e) {
      alertaError(e.message);
    }
  };

  if (cargando) return <Cargando />;
  if (error) return <p className="text-danger text-center">{error} · <Link to="/perfil">Volver</Link></p>;

  const iniciales = {
    titulo: p.titulo,
    descripcion: p.descripcion,
    precio: String(p.precio),
    stock: String(p.stock),
    categoria_id: String(p.categoria.id),
    imagen_url: p.imagen_url ?? '',
  };

  return (
    <>
      <h1 className="h3 mb-4">Editar publicación</h1>
      <PublicacionForm categorias={categorias} valoresIniciales={iniciales} textoBoton="Guardar cambios" onSubmit={handleSubmit} />
    </>
  );
}
