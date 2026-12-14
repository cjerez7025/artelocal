import { Button, Container, Nav, Navbar as BsNavbar } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Avatar from './Avatar';

export default function Navbar() {
  const { estaLogueado, usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleSalir = () => {
    logout();
    navigate('/'); // redirección programática al cerrar sesión
  };

  return (
    <BsNavbar expand="md" sticky="top" className="navbar-artelocal">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="marca">
          <span className="marca-icono" aria-hidden="true">🏺</span> ArteLocal
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="menu" />
        <BsNavbar.Collapse id="menu">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/publicaciones" end>Galería</Nav.Link>
            {estaLogueado && <Nav.Link as={NavLink} to="/publicaciones/nueva">Publicar</Nav.Link>}
          </Nav>
          <Nav className="align-items-md-center gap-2 mt-2 mt-md-0">
            {estaLogueado ? (
              <>
                <Nav.Link as={NavLink} to="/perfil" className="d-flex align-items-center gap-2">
                  <Avatar usuario={usuario} className="avatar-sm" />
                  {usuario.nombre.split(' ')[0]}
                </Nav.Link>
                <Button variant="outline-primary" size="sm" onClick={handleSalir}>Salir</Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-primary" size="sm">Iniciar sesión</Button>
                <Button as={Link} to="/registro" variant="primary" size="sm">Registrarse</Button>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
