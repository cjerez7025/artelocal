import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ImagenProducto from './ImagenProducto';
import FavoritoBtn from './FavoritoBtn';
import { estiloCategoria } from '../utils/categorias';
import { formatoCLP } from '../utils/formato';

// Tarjeta reutilizable. Por props decide si muestra favorito o acciones de edición.
export default function PublicacionCard({ publicacion, mostrarFavorito = true, onEliminar }) {
  const { id, titulo, precio, stock, imagen_url, categoria, vendedor } = publicacion;
  const { emoji } = estiloCategoria(categoria);

  return (
    <Card className="h-100 tarjeta-producto">
      <Link to={`/publicaciones/${id}`} className="tarjeta-imagen" aria-label={`Ver ${titulo}`}>
        <ImagenProducto src={imagen_url} alt={titulo} categoria={categoria} className="card-img-top" />
        <span className="etiqueta-categoria">{emoji} {categoria}</span>
      </Link>
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h3" className="h6 mb-1">{titulo}</Card.Title>
        <Card.Text className="small text-muted mb-2">Por {vendedor}</Card.Text>
        <div className="d-flex align-items-baseline justify-content-between mb-3">
          <span className="precio">{formatoCLP(precio)}</span>
          <span className="small text-muted">{stock} disp.</span>
        </div>

        <div className="mt-auto d-flex gap-2 flex-wrap">
          <Button as={Link} to={`/publicaciones/${id}`} variant="primary" size="sm" className="flex-grow-1">Ver detalle</Button>
          {mostrarFavorito && <FavoritoBtn publicacionId={id} />}
          {onEliminar && (
            <>
              <Button as={Link} to={`/publicaciones/${id}/editar`} variant="outline-secondary" size="sm">Editar</Button>
              <Button variant="outline-danger" size="sm" onClick={() => onEliminar(publicacion)}>Eliminar</Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
