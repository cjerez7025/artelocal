import { useCallback, useState } from 'react';

// Maneja los valores de un formulario controlado
export function useForm(valoresIniciales) {
  const [valores, setValores] = useState(valoresIniciales);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  }, []);

  const reset = useCallback(() => setValores(valoresIniciales), [valoresIniciales]);

  return { valores, setValores, handleChange, reset };
}
