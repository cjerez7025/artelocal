import Swal from 'sweetalert2';

const base = { confirmButtonColor: '#8d6e63' };

export const alertaExito = (titulo, texto) => Swal.fire({ ...base, icon: 'success', title: titulo, text: texto, timer: 2000, showConfirmButton: false });
export const alertaError = (texto) => Swal.fire({ ...base, icon: 'error', title: 'Ups', text: texto });
export const confirmar = async (titulo, texto) => {
  const { isConfirmed } = await Swal.fire({
    ...base, icon: 'warning', title: titulo, text: texto,
    showCancelButton: true, confirmButtonText: 'Sí, continuar', cancelButtonText: 'Cancelar',
  });
  return isConfirmed;
};
