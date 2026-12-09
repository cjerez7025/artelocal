import { useCallback, useEffect, useMemo, useReducer } from 'react';
import { categoriasService, favoritosService, publicacionesService } from '../services/recursos';
import { useAuth } from '../hooks/useAuth';
import { PublicacionesContext } from './contexts';

const estadoInicial = {
  publicaciones: [],
  total: 0,
  cargando: false,
  error: null,
  categorias: [],
  favoritos: [], // publicaciones marcadas por el usuario logueado
};

function reducer(state, action) {
  switch (action.type) {
    case 'LISTA_CARGANDO':
      return { ...state, cargando: true, error: null };
    case 'LISTA_OK':
      return { ...state, cargando: false, publicaciones: action.publicaciones, total: action.total };
    case 'LISTA_ERROR':
      return { ...state, cargando: false, error: action.error };
    case 'CATEGORIAS':
      return { ...state, categorias: action.categorias };
    case 'FAVORITOS':
      return { ...state, favoritos: action.favoritos };
    default:
      return state;
  }
}

export function PublicacionesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);
  const { token, estaLogueado } = useAuth();

  const cargarPublicaciones = useCallback(async (filtros) => {
    dispatch({ type: 'LISTA_CARGANDO' });
    try {
      const { publicaciones, total } = await publicacionesService.listar(filtros);
      dispatch({ type: 'LISTA_OK', publicaciones, total });
    } catch (e) {
      dispatch({ type: 'LISTA_ERROR', error: e.message });
    }
  }, []);

  const cargarFavoritos = useCallback(async () => {
    if (!token) return dispatch({ type: 'FAVORITOS', favoritos: [] });
    try {
      dispatch({ type: 'FAVORITOS', favoritos: await favoritosService.listar(token) });
    } catch {
      dispatch({ type: 'FAVORITOS', favoritos: [] });
    }
  }, [token]);

  // Las categorías se cargan una vez; los favoritos cada vez que cambia la sesión
  useEffect(() => {
    categoriasService.listar().then((categorias) => dispatch({ type: 'CATEGORIAS', categorias })).catch(() => {});
  }, []);

  useEffect(() => { cargarFavoritos(); }, [cargarFavoritos]);

  const esFavorito = useCallback((id) => state.favoritos.some((f) => f.id === id), [state.favoritos]);

  const toggleFavorito = useCallback(async (id) => {
    if (esFavorito(id)) await favoritosService.quitar(token, id);
    else await favoritosService.agregar(token, id);
    await cargarFavoritos();
  }, [esFavorito, token, cargarFavoritos]);

  const crearPublicacion = useCallback((datos) => publicacionesService.crear(token, datos), [token]);
  const actualizarPublicacion = useCallback((id, datos) => publicacionesService.actualizar(token, id, datos), [token]);
  const eliminarPublicacion = useCallback(async (id) => {
    await publicacionesService.eliminar(token, id);
    await cargarFavoritos();
  }, [token, cargarFavoritos]);

  const value = useMemo(() => ({
    ...state,
    estaLogueado,
    cargarPublicaciones,
    esFavorito,
    toggleFavorito,
    crearPublicacion,
    actualizarPublicacion,
    eliminarPublicacion,
  }), [state, estaLogueado, cargarPublicaciones, esFavorito, toggleFavorito, crearPublicacion, actualizarPublicacion, eliminarPublicacion]);

  return <PublicacionesContext.Provider value={value}>{children}</PublicacionesContext.Provider>;
}
