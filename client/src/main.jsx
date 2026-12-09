import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { PublicacionesProvider } from './context/PublicacionesContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PublicacionesProvider>
          <App />
        </PublicacionesProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
