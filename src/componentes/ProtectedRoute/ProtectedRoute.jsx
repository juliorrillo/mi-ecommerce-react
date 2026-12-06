import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Cargando from '../ui/Cargando';

const ProtectedRoute = ({ children, rolesPermitidos }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Cargando />;

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
