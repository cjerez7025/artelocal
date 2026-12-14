import { useState } from 'react';

// Círculo con la foto del usuario (avatar_url). Si no hay URL o la imagen
// no carga, muestra la inicial del nombre como antes.
export default function Avatar({ usuario, className = '' }) {
  const [urlFallida, setUrlFallida] = useState(null);
  const url = usuario.avatar_url;
  const mostrarFoto = Boolean(url) && url !== urlFallida;

  return (
    <span className={`avatar ${className}`} aria-hidden="true">
      {mostrarFoto
        ? <img src={url} alt="" onError={() => setUrlFallida(url)} />
        : usuario.nombre[0]}
    </span>
  );
}
