import { useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useForm } from '../hooks/useForm';
import { alertaError } from '../utils/alertas';

const INICIAL = { email: '', password: '' };

export default function Login() {
  const { valores, handleChange } = useForm(INICIAL);
  const [enviando, setEnviando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname ?? '/perfil';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    try {
      await login(valores.email, valores.password);
      navigate(destino, { replace: true }); // redirección programática tras el login
    } catch (err) {
      alertaError(err.message);
      setEnviando(false);
    }
  };

  return (
    <Card className="mx-auto form-card" body>
      <h1 className="h4">ArteLocal</h1>
      <p className="fw-semibold border-bottom pb-2">Iniciar sesión</p>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control type="email" name="email" placeholder="nombre@ejemplo.cl" value={valores.email} onChange={handleChange} required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control type="password" name="password" value={valores.password} onChange={handleChange} required />
        </Form.Group>
        <div className="d-flex gap-2">
          <Button type="submit" disabled={enviando}>{enviando ? 'Ingresando...' : 'Ingresar'}</Button>
          <Button as={Link} to="/" variant="outline-secondary">Volver</Button>
        </div>
      </Form>
      <p className="small text-muted mt-3 mb-0">
        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link><br />
        Demo: demo@artelocal.cl / demo1234
      </p>
    </Card>
  );
}
