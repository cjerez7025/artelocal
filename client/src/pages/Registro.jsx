import { useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useForm } from '../hooks/useForm';
import { alertaError, alertaExito } from '../utils/alertas';

const INICIAL = { nombre: '', email: '', ciudad: '', telefono: '', password: '', confirmar: '' };

export default function Registro() {
  const { valores, handleChange } = useForm(INICIAL);
  const [enviando, setEnviando] = useState(false);
  const { registrar } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (valores.password.length < 6) return alertaError('La contraseña debe tener al menos 6 caracteres');
    if (valores.password !== valores.confirmar) return alertaError('Las contraseñas no coinciden');

    setEnviando(true);
    try {
      const { confirmar, ...datos } = valores; // eslint-disable-line no-unused-vars
      await registrar(Object.fromEntries(Object.entries(datos).filter(([, v]) => v !== '')));
      await alertaExito('Cuenta creada', 'Ahora puedes iniciar sesión');
      navigate('/login');
    } catch (err) {
      alertaError(err.message);
      setEnviando(false);
    }
  };

  const campo = (name, label, props = {}) => (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control name={name} value={valores[name]} onChange={handleChange} {...props} />
    </Form.Group>
  );

  return (
    <Card className="mx-auto form-card" body>
      <h1 className="h4">ArteLocal</h1>
      <p className="fw-semibold border-bottom pb-2">Registrarse</p>
      <Form onSubmit={handleSubmit}>
        {campo('nombre', 'Nombre completo', { required: true })}
        {campo('email', 'Correo electrónico', { type: 'email', required: true })}
        {campo('ciudad', 'Ciudad')}
        {campo('telefono', 'Teléfono (opcional)')}
        {campo('password', 'Contraseña', { type: 'password', required: true })}
        {campo('confirmar', 'Confirmar contraseña', { type: 'password', required: true })}
        <div className="d-flex gap-2">
          <Button type="submit" disabled={enviando}>{enviando ? 'Registrando...' : 'Registrarme'}</Button>
          <Button as={Link} to="/" variant="outline-secondary">Volver</Button>
        </div>
      </Form>
      <p className="small text-muted mt-3 mb-0">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </Card>
  );
}
