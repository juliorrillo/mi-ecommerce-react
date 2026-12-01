import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import { firebaseConfigurado } from './firebase/config';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import App from './App.jsx';
import FaltaConfiguracion from './componentes/FaltaConfiguracion/FaltaConfiguracion';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {firebaseConfigurado ? (
      <HelmetProvider>
        <BrowserRouter>
          <AuthProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </AuthProvider>
        </BrowserRouter>
      </HelmetProvider>
    ) : (
      <FaltaConfiguracion />
    )}
  </StrictMode>,
);
