import { Badge, Card, Col, Row } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import Cargando from '../components/Cargando';
import FavoritoBtn from '../components/FavoritoBtn';
import ImagenProducto from '../components/ImagenProducto';
import { useFetch } from '../hooks/useFetch';
import { publicacionesService } from '../services/recursos';
import { estiloCategoria } from '../utils/categorias';
import { formatoCLP, formatoFecha } from '../utils/formato';

export default function DetallePublicacion() {
  const { id } = useParams();
  const { data: p, cargando, error } = useFetch(() => publicacionesService.obtener(id), [id]);

  if (cargando) return <Cargando />;
  if (error) {
    return (
      <div className="text-center py-5">
        <p className="text-danger">{error}</p>
        <Link to="/publicaciones">Volver a la galería</Link>
      </div>
    );
  }

  return (
    <>
      <nav className="small text-muted mb-3">
        <Link to="/publicaciones">Galería</Link> › <Link to={`/publicaciones?categoria=${p.categoria.id}`}>{p.categoria.nombre}</Link> › {p.titulo}
      </nav>
      <Row className="g-4">
        <Col md={6}>
          <ImagenProducto src={p.imagen_url} alt={p.titulo} categoria={p.categoria.nombre} className="img-fluid w-100 detalle-imagen" />
        </Col>
        <Col md={6}>
          <Badge className="etiqueta-pill mb-2">{estiloCategoria(p.categoria.nombre).emoji} {p.categoria.nombre}</Badge>
          <h1 className="h2">{p.titulo}</h1>
          <p className="precio precio-grande mb-1">{formatoCLP(p.precio)}</p>
          <p className="text-muted small">
            {p.stock} disponibles · {p.estado} · Publicado el {formatoFecha(p.creado_en)}
          </p>
          <p className="mb-4">{p.descripcion}</p>
          <div className="mb-4"><FavoritoBtn publicacionId={p.id} conTexto /></div>

          <Card body className="tarjeta-vendedor">
            <div className="d-flex align-items-center gap-3">
              <span className="avatar" aria-hidden="true">{p.vendedor.nombre[0]}</span>
              <div>
                <div className="small text-muted">Vendido por</div>
                <div className="fw-bold">{p.vendedor.nombre}</div>
                <div className="small text-muted">📍 {p.vendedor.ciudad} · 📞 {p.vendedor.telefono}</div>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </>
  );
}
