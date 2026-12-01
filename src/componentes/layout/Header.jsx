// Barra de navegación responsiva con React-Bootstrap (Clases 12, 13 y 14).
// Cambia según si hay un usuario logueado y su rol.
import { NavLink, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, NavDropdown, Button } from 'react-bootstrap';
import { FaStore, FaUserCircle, FaSignInAlt, FaSignOutAlt, FaTools, FaTicketAlt, FaUserPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import CartWidget from '../CartWidget/CartWidget';
import { useAuth } from '../../context/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    await logout();
    toast.info('Cerraste sesión');
    navigate('/');
  };

  return (
    <header>
      <Navbar expand="md" className="navbar-tienda shadow-sm" collapseOnSelect>
        <Container>
          <Navbar.Brand as={NavLink} to="/" className="fw-bold d-flex align-items-center gap-2">
            <FaStore aria-hidden="true" /> TalentoLab
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="menu-principal" label="Abrir menú de navegación" />
          <Navbar.Collapse id="menu-principal">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/" end>
                Inicio
              </Nav.Link>
              <Nav.Link as={NavLink} to="/productos">
                Productos
              </Nav.Link>
              <Nav.Link as={NavLink} to="/productos-nacionales">
                Nacionales
              </Nav.Link>
              {/* Solo los administradores ven la gestión */}
              {user?.rol === 'admin' && (
                <NavDropdown
                  title={
                    <span>
                      <FaTools className="me-1" aria-hidden="true" />
                      Gestión
                    </span>
                  }
                  id="menu-gestion"
                >
                  <NavDropdown.Item as={NavLink} to="/alta">
                    <FaTools className="me-2" aria-hidden="true" />
                    Productos
                  </NavDropdown.Item>
                  <NavDropdown.Item as={NavLink} to="/admin/cupones">
                    <FaTicketAlt className="me-2" aria-hidden="true" />
                    Cupones
                  </NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>

            <Nav className="align-items-md-center gap-md-2">
              {user ? (
                <>
                  <Nav.Link as={NavLink} to="/perfil" aria-label="Mi perfil">
                    <FaUserCircle className="me-1" aria-hidden="true" />
                    <span className="d-md-none d-lg-inline">{user.email}</span>
                  </Nav.Link>
                  <Button variant="outline-dark" size="sm" onClick={cerrarSesion} className="my-2 my-md-0">
                    <FaSignOutAlt className="me-1" aria-hidden="true" />
                    Cerrar sesión
                  </Button>
                </>
              ) : (
                <>
                  <Nav.Link as={NavLink} to="/login">
                    <FaSignInAlt className="me-1" aria-hidden="true" />
                    Login
                  </Nav.Link>
                  <Nav.Link as={NavLink} to="/registro">
                    <FaUserPlus className="me-1" aria-hidden="true" />
                    Registrarse
                  </Nav.Link>
                </>
              )}
              <Nav.Link as={NavLink} to="/carrito" aria-label="Ver carrito de compras">
                <CartWidget />
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}
