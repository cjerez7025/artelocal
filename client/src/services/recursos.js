// Un servicio por recurso del contrato de la API (ver 05-contrato-api-rest.md del Hito 1)
import { request } from './api';

export const authService = {
  registro: (datos) => request('/registro', { method: 'POST', body: datos }),
  login: (email, password) => request('/login', { method: 'POST', body: { email, password } }),
  perfil: (token) => request('/perfil', { token }),
  actualizarPerfil: (token, datos) => request('/perfil', { method: 'PUT', body: datos, token }),
};

export const categoriasService = {
  listar: () => request('/categorias'),
};

export const publicacionesService = {
  listar: ({ categoria, busqueda, orden, page, limit } = {}) => {
    const params = new URLSearchParams();
    if (categoria) params.set('categoria', categoria);
    if (busqueda) params.set('busqueda', busqueda);
    if (orden) params.set('orden', orden);
    if (page) params.set('page', page);
    if (limit) params.set('limit', limit);
    const qs = params.toString();
    return request(`/publicaciones${qs ? `?${qs}` : ''}`);
  },
  obtener: (id) => request(`/publicaciones/${id}`),
  misPublicaciones: (token) => request('/mis-publicaciones', { token }),
  crear: (token, datos) => request('/publicaciones', { method: 'POST', body: datos, token }),
  actualizar: (token, id, datos) => request(`/publicaciones/${id}`, { method: 'PUT', body: datos, token }),
  eliminar: (token, id) => request(`/publicaciones/${id}`, { method: 'DELETE', token }),
};

export const favoritosService = {
  listar: (token) => request('/favoritos', { token }),
  agregar: (token, publicacionId) => request(`/favoritos/${publicacionId}`, { method: 'POST', token }),
  quitar: (token, publicacionId) => request(`/favoritos/${publicacionId}`, { method: 'DELETE', token }),
};
