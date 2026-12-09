import { useState } from 'react';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm';
import ImagenProducto from './ImagenProducto';

const VACIO = { titulo: '', descripcion: '', precio: '', stock: '1', categoria_id: '', imagen_url: '' };

// Formulario compartido por "Crear" y "Editar" publicación
export default function PublicacionForm({ categorias, valoresIniciales = VACIO, textoBoton, onSubmit }) {
  const { valores, handleChange } = useForm(valoresIniciales);
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    try {
      await onSubmit({
        ...valores,
        precio: Number(valores.precio),
        stock: Number(valores.stock),
        categoria_id: Number(valores.categoria_id),
        imagen_url: valores.imagen_url.trim() || undefined,
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-3">
        <Col md={7}>
          <Form.Group className="mb-3" controlId="titulo">
            <Form.Label>Título</Form.Label>
            <Form.Control name="titulo" value={valores.titulo} onChange={handleChange} maxLength={120} required />
          </Form.Group>
          <Form.Group className="mb-3" controlId="categoria_id">
            <Form.Label>Categoría</Form.Label>
            <Form.Select name="categoria_id" value={valores.categoria_id} onChange={handleChange} required>
              <option value="">Selecciona una categoría</option>
              {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </Form.Select>
          </Form.Group>
          <Row>
            <Col>
              <Form.Group className="mb-3" controlId="precio">
                <Form.Label>Precio (CLP)</Form.Label>
                <Form.Control type="number" min="0" step="1" name="precio" value={valores.precio} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3" controlId="stock">
                <Form.Label>Stock</Form.Label>
                <Form.Control type="number" min="0" step="1" name="stock" value={valores.stock} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>
        </Col>
        <Col md={5}>
          <Form.Group className="mb-3" controlId="imagen_url">
            <Form.Label>URL de la imagen</Form.Label>
            <Form.Control type="url" name="imagen_url" placeholder="https://..." value={valores.imagen_url} onChange={handleChange} />
          </Form.Group>
          <ImagenProducto src={valores.imagen_url} alt="Vista previa" className="img-fluid rounded border vista-previa" />
        </Col>
      </Row>
      <Form.Group className="mb-4" controlId="descripcion">
        <Form.Label>Descripción</Form.Label>
        <Form.Control as="textarea" rows={4} name="descripcion" value={valores.descripcion} onChange={handleChange} required />
      </Form.Group>
      <div className="d-flex gap-2">
        <Button variant="outline-secondary" onClick={() => navigate(-1)}>Cancelar</Button>
        <Button type="submit" disabled={enviando}>{enviando ? 'Guardando...' : textoBoton}</Button>
      </div>
    </Form>
  );
}
