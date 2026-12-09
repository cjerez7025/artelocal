import { mockRequest } from './mockServer';

// Para usar el backend real (Hito 3): VITE_USE_MOCK=false y VITE_API_URL en .env
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function request(path, { method = 'GET', body, token } = {}) {
  if (USE_MOCK) {
    try {
      return await mockRequest(method, path, body, token);
    } catch (e) {
      throw new ApiError(e.status ?? 500, e.message);
    }
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.error || 'Error inesperado');
  return data;
}
