// Inicio de sesión con Firebase Authentication (Clase 12)
import { useState } from 'react';
import { Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaSignInAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import Seo from '../ui/Seo';
import { mensajeErrorAuth } from './erroresAuth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Si veníamos de una ruta protegida, volvemos ahí después del login
  const destino = location.state?.from?.pathname ?? '/';

  if (user) return <Navigate to={destino} replace />;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setEnviando(true);
    try {
      await login(email, password);
      toast.success('¡Inicio de sesión exitoso!');
      navigate(destino, { replace: true });
    } catch (err) {
      console.error('Error en el login:', err.code, err.message);
      setError(mensajeErrorAuth(err.code));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <Seo titulo="Iniciar sesión" />
      <Form onSubmit={handleLogin} className="p-4 border rounded shadow bg-white">
        <h1 className="h3 mb-4 text-center">Iniciar sesión</h1>
        <Form.Group className="mb-3" controlId="login-email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control
            type="email"
            placeholder="Ingresá tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="login-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </Form.Group>
        {error && <Alert variant="danger">{error}</Alert>}
        <Button type="submit" variant="success" className="w-100" size="lg" disabled={enviando}>
          {enviando ? (
            <Spinner as="span" animation="border" size="sm" role="status" aria-label="Ingresando" />
          ) : (
            <>
              <FaSignInAlt className="me-2" aria-hidden="true" />
              Ingresar
            </>
          )}
        </Button>
        <p className="text-center mt-3 mb-0">
          ¿No tenés una cuenta? <Link to="/registro">Registrate acá</Link>
        </p>
      </Form>
    </Container>
  );
};

export default Login;
