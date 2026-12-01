// Contador para agregar productos al carrito (Clase 9).
// Muestra cuántas unidades ya están en el carrito (dato global del CartContext)
// y el contador local define cuántas se suman en el próximo clic.
import { useState } from 'react';
import { Button, ButtonGroup, Badge } from 'react-bootstrap';
import { FaMinus, FaPlus, FaCartPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCart } from '../../context/CartContext';

export default function ItemCount({ producto, tamanio }) {
  const { addToCart, getCantidadActual } = useCart();
  const [cantidad, setCantidad] = useState(1);

  const cantidadActual = getCantidadActual(producto.id);
  const stock = Number(producto.stock) || 0;
  const disponible = Math.max(stock - cantidadActual, 0);
  const cantidadValida = Math.min(cantidad, disponible);

  const decrementar = () => setCantidad((c) => Math.max(c - 1, 1));
  const incrementar = () => setCantidad((c) => Math.min(c + 1, disponible));

  const handleAddToCart = () => {
    if (cantidadValida < 1) return;
    addToCart(producto, cantidadValida);
    toast.success(`Agregaste ${cantidadValida} × ${producto.nombre} al carrito`);
    setCantidad(1);
  };

  return (
    <div className="d-flex flex-column align-items-center gap-2 w-100">
      <small className="text-muted">
        En el carrito: <Badge bg={cantidadActual > 0 ? 'success' : 'secondary'}>{cantidadActual}</Badge>
      </small>

      {disponible > 0 ? (
        <>
          <ButtonGroup aria-label="Cantidad a agregar">
            <Button variant="outline-secondary" onClick={decrementar} disabled={cantidadValida <= 1} aria-label="Quitar una unidad">
              <FaMinus />
            </Button>
            <Button variant="light" disabled aria-live="polite" aria-label={`Cantidad: ${cantidadValida}`}>
              {cantidadValida}
            </Button>
            <Button variant="outline-secondary" onClick={incrementar} disabled={cantidadValida >= disponible} aria-label="Sumar una unidad">
              <FaPlus />
            </Button>
          </ButtonGroup>
          <Button
            variant="primary"
            size={tamanio}
            className="w-100"
            onClick={handleAddToCart}
            aria-label={`Agregar ${cantidadValida} unidades de ${producto.nombre} al carrito`}
          >
            <FaCartPlus className="me-2" />
            Agregar {cantidadValida} al carrito
          </Button>
        </>
      ) : (
        <Button variant="secondary" size={tamanio} className="w-100" disabled>
          {stock === 0 ? 'Sin stock' : 'Ya tenés todo el stock en el carrito'}
        </Button>
      )}
    </div>
  );
}
