import { useEffect, useState } from 'react';
import { Col, Form, Pagination, Row } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import Cargando from '../components/Cargando';
import ListaPublicaciones from '../components/ListaPublicaciones';
import { useDebounce } from '../hooks/useDebounce';
import { usePublicaciones } from '../hooks/usePublicaciones';

const POR_PAGINA = 6;

export default function Galeria() {
  const { publicaciones, total, cargando, error, categorias, cargarPublicaciones } = usePublicaciones();
  // Los filtros viven en la URL (?categoria=1&orden=precio_asc&page=2) para poder compartir la vista
  const [params, setParams] = useSearchParams();
  const categoria = params.get('categoria') ?? '';
  const orden = params.get('orden') ?? 'recientes';
  const page = Number(params.get('page')) || 1;
  const busquedaUrl = params.get('busqueda') ?? '';

  const [texto, setTexto] = useState(busquedaUrl);
  const busqueda = useDebounce(texto, 400);

  const actualizar = (cambios) => {
    const siguiente = new URLSearchParams(params);
    Object.entries({ page: 1, ...cambios }).forEach(([k, v]) => (v ? siguiente.set(k, v) : siguiente.delete(k)));
    setParams(siguiente);
  };

  // la búsqueda (con debounce) actualiza la URL
  useEffect(() => {
    if (busqueda !== busquedaUrl) actualizar({ busqueda });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busqueda]);

  // cada cambio de filtros recarga el listado
  useEffect(() => {
    cargarPublicaciones({ categoria, busqueda: busquedaUrl, orden, page, limit: POR_PAGINA });
  }, [cargarPublicaciones, categoria, busquedaUrl, orden, page]);

  const totalPaginas = Math.max(1, Math.ceil(total / POR_PAGINA));

  return (
    <>
      <h1 className="titulo-seccion">Galería de publicaciones</h1>

      <Row className="g-2 mb-4 barra-filtros">
        <Col md={5}>
          <Form.Control
            type="search"
            placeholder="Buscar producto..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            aria-label="Buscar"
          />
        </Col>
        <Col md={4}>
          <Form.Select value={categoria} onChange={(e) => actualizar({ categoria: e.target.value })} aria-label="Categoría">
            <option value="">Todas las categorías</option>
            {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={orden} onChange={(e) => actualizar({ orden: e.target.value === 'recientes' ? '' : e.target.value })} aria-label="Ordenar">
            <option value="recientes">Más recientes</option>
            <option value="precio_asc">Precio: menor a mayor</option>
            <option value="precio_desc">Precio: mayor a menor</option>
          </Form.Select>
        </Col>
      </Row>

      {cargando && <Cargando />}
      {error && <p className="text-danger text-center">{error}</p>}
      {!cargando && !error && (
        <ListaPublicaciones publicaciones={publicaciones} vacio="No encontramos publicaciones con esos filtros." />
      )}

      {totalPaginas > 1 && (
        <Pagination className="justify-content-center mt-4">
          <Pagination.Prev disabled={page <= 1} onClick={() => actualizar({ page: page - 1 })} />
          {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
            <Pagination.Item key={n} active={n === page} onClick={() => actualizar({ page: n })}>{n}</Pagination.Item>
          ))}
          <Pagination.Next disabled={page >= totalPaginas} onClick={() => actualizar({ page: page + 1 })} />
        </Pagination>
      )}
    </>
  );
}
