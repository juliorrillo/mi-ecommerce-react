// Registro de nuevos usuarios (Clase 12)
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { FaUserPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import Seo from '../ui/Seo';
import { mensajeErrorAuth } from './erroresAuth';

const Registro = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    setEnviando(true);
    try {
      await signup(email, password);
      // Firebase deja la sesión iniciada automáticamente
      toast.success('¡Cuenta creada! Ya estás logueado.');
      navigate('/');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        const quiereLoguearse = window.confirm(
          'Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?'
        );
        navigate(quiereLoguearse ? '/login' : '/');
      } else {
        console.error('Error en el registro:', err.message);
        setError(mensajeErrorAuth(err.code));
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <Seo titulo="Crear cuenta" />
      <Form onSubmit={handleSubmit} className="p-4 border rounded shadow bg-white">
        <h1 className="h3 mb-4 text-center">Crear una nueva cuenta</h1>
        <Form.Group className="mb-3" controlId="registro-email">
          <Form.Label>Correo electrónico</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="registro-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            autoComplete="new-password"
            minLength={6}
            required
          />
        </Form.Group>
        {error && <Alert variant="danger">{error}</Alert>}
        <Button type="submit" variant="primary" className="w-100" size="lg" disabled={enviando}>
          {enviando ? (
            <Spinner as="span" animation="border" size="sm" role="status" aria-label="Registrando" />
          ) : (
            <>
              <FaUserPlus className="me-2" aria-hidden="true" />
              Registrarse
            </>
          )}
        </Button>
        <p className="text-center mt-3 mb-0">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </Form>
    </Container>
  );
};

export default Registro;
