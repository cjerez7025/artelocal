import { Col, Row } from 'react-bootstrap';
import PublicacionCard from './PublicacionCard';

// Renderizado dinámico: una tarjeta por cada publicación recibida
export default function ListaPublicaciones({ publicaciones, vacio = 'No hay publicaciones para mostrar.', ...propsCard }) {
  if (!publicaciones.length) return <p className="text-muted text-center py-4">{vacio}</p>;

  return (
    <Row xs={1} sm={2} lg={3} className="g-4">
      {publicaciones.map((p) => (
        <Col key={p.id}>
          <PublicacionCard publicacion={p} {...propsCard} />
        </Col>
      ))}
    </Row>
  );
}
