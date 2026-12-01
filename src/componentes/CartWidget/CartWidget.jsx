import { Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';

export default function CartWidget() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  return (
    <span className="d-inline-flex align-items-center gap-1 position-relative">
      <FaShoppingCart size={22} aria-hidden="true" />
      <span className="d-md-none ms-1">Carrito</span>
      {totalItems > 0 && (
        <Badge pill bg="danger">
          {totalItems}
        </Badge>
      )}
    </span>
  );
}
