import { useState } from 'react';
import { estiloCategoria } from '../utils/categorias';

// Muestra la foto del producto; si no hay (o falla), una ilustración con el ícono de su categoría
export default function ImagenProducto({ src, alt, categoria, className = '', ...resto }) {
  const [fallo, setFallo] = useState(false);

  if (!src || fallo) {
    const { emoji, desde, hasta } = estiloCategoria(categoria);
    return (
      <div
        role="img"
        aria-label={alt}
        className={`img-placeholder ${className}`}
        style={{ background: `linear-gradient(135deg, ${desde}, ${hasta})` }}
      >
        <span aria-hidden="true">{emoji}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} onError={() => setFallo(true)} loading="lazy" {...resto} />;
}
