import { Button, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Cargando from '../components/Cargando';
import ListaPublicaciones from '../components/ListaPublicaciones';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { usePublicaciones } from '../hooks/usePublicaciones';
import { publicacionesService } from '../services/recursos';
import { estiloCategoria } from '../utils/categorias';

const PASOS = [
  { icono: '🔎', titulo: 'Descubre', texto: 'Explora piezas únicas hechas a mano por artesanos de todo Chile.' },
  { icono: '💬', titulo: 'Conecta', texto: 'Revisa el detalle y contacta directo con quien lo hizo.' },
  { icono: '🏺', titulo: 'Vende', texto: 'Crea tu cuenta y publica tus productos en minutos.' },
];

export default function Home() {
  const { categorias } = usePublicaciones();
  const { estaLogueado } = useAuth();
  const { data, cargando, error } = useFetch(() => publicacionesService.listar({ limit: 3 }), []);

  return (
    <>
      <section className="hero mb-5">
        <div className="hero-contenido">
          <span className="hero-etiqueta">Hecho a mano · Directo del taller</span>
          <h1 className="display-4">Compra directo a quienes lo hacen</h1>
          <p className="lead">
            ArteLocal reúne a artesanos y emprendedores locales. Descubre piezas únicas
            o publica tus propios productos.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Button as={Link} to="/publicaciones" variant="light" size="lg">Ver galería</Button>
            <Button as={Link} to={estaLogueado ? '/publicaciones/nueva' : '/registro'} variant="outline-light" size="lg">
              Quiero vender
            </Button>
          </div>
        </div>
        <div className="hero-decoracion" aria-hidden="true">
          <span>🏺</span><span>🧶</span><span>💍</span><span>🥄</span>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="titulo-seccion">Explora por categoría</h2>
        <Row xs={2} md={3} lg={6} className="g-3">
          {categorias.map((c) => {
            const { emoji, desde, hasta } = estiloCategoria(c.nombre);
            return (
              <Col key={c.id}>
                <Link to={`/publicaciones?categoria=${c.id}`} className="categoria-tile" title={c.descripcion}>
                  <span className="categoria-icono" style={{ background: `linear-gradient(135deg, ${desde}, ${hasta})` }}>{emoji}</span>
                  {c.nombre}
                </Link>
              </Col>
            );
          })}
        </Row>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-end mb-3">
          <h2 className="titulo-seccion mb-0">Publicaciones recientes</h2>
          <Link to="/publicaciones" className="fw-semibold">Ver todas →</Link>
        </div>
        {cargando && <Cargando />}
        {error && <p className="text-danger">{error}</p>}
        {data && <ListaPublicaciones publicaciones={data.publicaciones} />}
      </section>

      <section className="mb-5">
        <h2 className="titulo-seccion text-center">¿Cómo funciona?</h2>
        <Row className="g-4">
          {PASOS.map((p, i) => (
            <Col md={4} key={p.titulo}>
              <div className="paso h-100">
                <span className="paso-numero">{i + 1}</span>
                <div className="paso-icono" aria-hidden="true">{p.icono}</div>
                <h3 className="h5">{p.titulo}</h3>
                <p className="text-muted mb-0">{p.texto}</p>
              </div>
            </Col>
          ))}
        </Row>
      </section>

      {!estaLogueado && (
        <section className="banda-cta text-center">
          <h2 className="mb-2">¿Tienes un taller o emprendimiento?</h2>
          <p className="mb-4">Crea tu cuenta gratis y empieza a vender hoy.</p>
          <Button as={Link} to="/registro" variant="primary" size="lg">Crear mi cuenta</Button>
        </section>
      )}
    </>
  );
}
