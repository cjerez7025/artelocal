import { useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import Cargando from '../components/Cargando';
import ListaPublicaciones from '../components/ListaPublicaciones';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { useForm } from '../hooks/useForm';
import { usePublicaciones } from '../hooks/usePublicaciones';
import { authService, publicacionesService } from '../services/recursos';
import { alertaError, alertaExito, confirmar } from '../utils/alertas';
import { formatoFecha } from '../utils/formato';

function EditarDatos({ datos, onGuardar, onCancelar }) {
  const { valores, handleChange } = useForm({
    nombre: datos.nombre, ciudad: datos.ciudad ?? '', telefono: datos.telefono ?? '', avatar_url: datos.avatar_url ?? '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(valores);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-2">
        <Col md={6}><Form.Control name="nombre" placeholder="Nombre" value={valores.nombre} onChange={handleChange} required /></Col>
        <Col md={6}><Form.Control name="ciudad" placeholder="Ciudad" value={valores.ciudad} onChange={handleChange} /></Col>
        <Col md={6}><Form.Control name="telefono" placeholder="Teléfono" value={valores.telefono} onChange={handleChange} /></Col>
        <Col md={6}><Form.Control type="url" name="avatar_url" placeholder="URL del avatar" value={valores.avatar_url} onChange={handleChange} /></Col>
      </Row>
      <div className="d-flex gap-2 mt-3">
        <Button type="submit" size="sm">Guardar</Button>
        <Button variant="outline-secondary" size="sm" onClick={onCancelar}>Cancelar</Button>
      </div>
    </Form>
  );
}

export default function Perfil() {
  const { token, actualizarPerfil } = useAuth();
  const { favoritos, eliminarPublicacion } = usePublicaciones();
  const [editando, setEditando] = useState(false);

  const perfil = useFetch(() => authService.perfil(token), [token]);
  const mias = useFetch(() => publicacionesService.misPublicaciones(token), [token]);

  const handleGuardar = async (valores) => {
    try {
      await actualizarPerfil(valores);
      await perfil.recargar();
      setEditando(false);
      alertaExito('Perfil actualizado');
    } catch (e) {
      alertaError(e.message);
    }
  };

  const handleEliminar = async (pub) => {
    if (!(await confirmar('¿Eliminar publicación?', `Se eliminará "${pub.titulo}". Esta acción no se puede deshacer.`))) return;
    try {
      await eliminarPublicacion(pub.id);
      await mias.recargar();
    } catch (e) {
      alertaError(e.message);
    }
  };

  if (perfil.cargando) return <Cargando />;
  if (perfil.error) return <p className="text-danger">{perfil.error}</p>;
  const u = perfil.data;

  return (
    <>
      <Card className="perfil-card mb-5">
        <div className="perfil-portada" />
        <div className="d-flex gap-3 align-items-start p-4 pt-0">
          <Avatar usuario={u} className="avatar-lg" />
          <div className="flex-grow-1">
            {editando ? (
              <EditarDatos datos={u} onGuardar={handleGuardar} onCancelar={() => setEditando(false)} />
            ) : (
              <>
                <h1 className="h4 mb-1">{u.nombre}</h1>
                <p className="text-muted mb-2">
                  {u.email} · {u.ciudad || 'Sin ciudad'} · {u.telefono || 'Sin teléfono'}<br />
                  Miembro desde {formatoFecha(u.creado_en)}
                </p>
                <Button variant="outline-secondary" size="sm" onClick={() => setEditando(true)}>Editar perfil</Button>
              </>
            )}
          </div>
        </div>
      </Card>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="titulo-seccion mb-0">Mis publicaciones</h2>
          <Button as={Link} to="/publicaciones/nueva" size="sm">+ Nueva publicación</Button>
        </div>
        {mias.cargando && <Cargando />}
        {mias.data && (
          <ListaPublicaciones
            publicaciones={mias.data}
            mostrarFavorito={false}
            onEliminar={handleEliminar}
            vacio="Aún no tienes publicaciones. ¡Crea la primera!"
          />
        )}
      </section>

      <section>
        <h2 className="titulo-seccion">Mis favoritos</h2>
        <ListaPublicaciones publicaciones={favoritos} vacio="Todavía no marcas favoritos." />
      </section>
    </>
  );
}
