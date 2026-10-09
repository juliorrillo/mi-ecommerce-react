import { useCart } from '../../context/CartContext';

export default function CartWidget() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '18px' }}>
      <span>🛒</span>
      {/* Solo mostramos el número si hay más de 0 productos */}
      {totalItems > 0 && (
        <span style={{ 
          backgroundColor: '#ff4d4d', 
          color: 'white', 
          borderRadius: '50%', 
          padding: '2px 6px', 
          fontSize: '14px', 
          fontWeight: 'bold' 
        }}>
          {totalItems}
        </span>
      )}
    </div>
  );
}