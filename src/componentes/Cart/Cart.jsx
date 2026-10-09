import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  // Traemos los datos y funciones del contexto
  const { cart, clearCart, getCartTotal } = useCart();

  // Renderizado condicional si el carrito está vacío
  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h2>El carrito está vacío</h2>
        <p>Agrega productos para continuar la compra.</p>
        <Link to="/productos" style={{ color: '#000', fontWeight: 'bold' }}>Ir al catálogo</Link>
      </div>
    );
  }

  // Renderizado de los productos
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', backgroundColor: 'white', borderRadius: '8px' }}>
      <h1 style={{ textAlign: 'center' }}>Carrito de Compras</h1>
      
      {cart.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #ccc', padding: '15px 0' }}>
          <div>
            <h4 style={{ margin: '0 0 5px 0' }}>{item.nombre}</h4>
            <p style={{ margin: 0 }}>Cantidad: {item.quantity}</p>
            <p style={{ margin: 0 }}>Precio unitario: ${item.precio}</p>
          </div>
          <div>
            <p style={{ fontWeight: 'bold' }}>Subtotal: ${item.precio * item.quantity}</p>
          </div>
        </div>
      ))}
      
      <div style={{ textAlign: 'right', marginTop: '20px' }}>
        <h2>Total a pagar: ${getCartTotal()}</h2>
        <button 
          onClick={clearCart} 
          style={{ padding: '10px 15px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Vaciar Carrito
        </button>
      </div>
    </div>
  );
}