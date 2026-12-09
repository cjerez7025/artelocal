// Ícono y colores de cada categoría (se usan en la portada, tarjetas y placeholders)
const ESTILOS = {
  Cerámica: { emoji: '🏺', desde: '#f1d3b9', hasta: '#d08b62' },
  Textil: { emoji: '🧶', desde: '#e9c9d6', hasta: '#b8718f' },
  Joyería: { emoji: '💍', desde: '#d9d6ee', hasta: '#8c84c4' },
  Madera: { emoji: '🥄', desde: '#dcc7a9', hasta: '#9b7448' },
  Cuero: { emoji: '👜', desde: '#e4cfc2', hasta: '#9c6648' },
  Alimentos: { emoji: '🍯', desde: '#f4e2a8', hasta: '#d9a42c' },
};

const DEFECTO = { emoji: '🎨', desde: '#e6d9cf', hasta: '#b9a090' };

export const estiloCategoria = (nombre) => ESTILOS[nombre] ?? DEFECTO;
