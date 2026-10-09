import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <div style={{ textAlign: 'center', padding: '40px', backgroundColor: 'white', borderRadius: '8px', maxWidth: '700px', margin: '0 auto' }}>
      <h1>¡Bienvenidos a Mi E-Commerce!</h1>
      <p>Encontramos la mejor tecnología y accesorios para potenciar tus proyectos diarios.</p>
      <br />
      <Link 
        to="/productos" 
        style={{ padding: '10px 20px', backgroundColor: '#8DE2D6', color: 'black', textDecoration: 'none', borderRadius: '4px', fontWeight: 'bold' }}
      >
        Ver Catálogo de Productos
      </Link>
    </div>
  );
}