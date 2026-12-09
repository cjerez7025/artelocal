import { Col, Container, Row } from 'react-bootstrap';
import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const ANIO = new Date().getFullYear();

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1 py-4 py-md-5">
        <Container>
          <Outlet />
        </Container>
      </main>
      <footer className="footer-artelocal">
        <Container>
          <Row className="gy-3 align-items-center">
            <Col md={6}>
              <div className="marca-footer">🏺 ArteLocal</div>
              <div className="small opacity-75">Marketplace de productos artesanales y emprendedores locales.</div>
            </Col>
            <Col md={6} className="text-md-end small">
              <Link to="/publicaciones">Galería</Link>
              <Link to="/registro">Vender</Link>
              <Link to="/login">Ingresar</Link>
              <div className="opacity-75 mt-2">© {ANIO} ArteLocal · Hecho con cariño en Chile</div>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
}
