import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; // 1. Importamos el hook

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  
  // 2. Estado para la cantidad a agregar
  const [cantidad, setCantidad] = useState(1); 
  
  // 3. Traemos la función del contexto
  const { addToCart } = useCart(); 

  useEffect(() => {
    fetch('/data/productos.json')
      .then(respuesta => respuesta.json())
      .then(datos => {
        const productoEncontrado = datos.find(p => p.id === parseInt(id));
        setProducto(productoEncontrado);
      })
      .catch(error => console.error("Error:", error))
      .finally(() => setCargando(false));
  }, [id]);

  // Función para manejar el clic
  const handleAddToCart = () => {
    addToCart(producto, cantidad);
    alert(`Agregaste ${cantidad} unidades de ${producto.nombre} al carrito.`);
  };

  if (cargando) return <h2 style={{ textAlign: 'center' }}>Cargando detalle...</h2>;
  if (!producto) return <h2 style={{ textAlign: 'center' }}>Producto no encontrado</h2>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', textAlign: 'center', backgroundColor: 'white', borderRadius: '8px' }}>
      <h2>{producto.nombre}</h2>
      <img src={producto.imagen} alt={producto.nombre} style={{ maxWidth: '300px', borderRadius: '8px' }} />
      <h3>Precio: ${producto.precio}</h3>
      <p>Stock disponible: {producto.stock}</p>
      
      {/* Controles de cantidad */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', margin: '15px 0' }}>
        <button onClick={() => setCantidad(cantidad > 1 ? cantidad - 1 : 1)} style={{ padding: '5px 10px' }}>-</button>
        <span style={{ fontSize: '18px' }}>{cantidad}</span>
        <button onClick={() => setCantidad(cantidad < producto.stock ? cantidad + 1 : producto.stock)} style={{ padding: '5px 10px' }}>+</button>
      </div>
      
      <button 
        onClick={handleAddToCart} // Le asignamos la función
        style={{ padding: '10px 20px', backgroundColor: '#8DE2D6', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}
      >
        Agregar al carrito
      </button>
      <br /><br />
      <Link to="/productos">Volver al catálogo</Link>
    </div>
  );
}