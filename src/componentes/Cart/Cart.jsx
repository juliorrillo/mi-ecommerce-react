import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Table, Button, Alert, Form, InputGroup, Spinner } from 'react-bootstrap';
import { FaTrash, FaCheck, FaShoppingBag, FaTicketAlt, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db, COLECCION_CUPONES } from '../../firebase/config';
import { useCart } from '../../context/CartContext';
import { BotonEliminar, Panel } from '../ui/Estilos';
import Seo from '../ui/Seo';
import { formatearPrecio } from '../../utils/formato';

export default function Cart() {
  const { cart, clearCart, getCartTotal, removeItem, cupon, aplicarCupon, quitarCupon, getDescuento, getTotalConDescuento } =
    useCart();
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState('');
  const [buscandoCupon, setBuscandoCupon] = useState(false);
  const [errorCupon, setErrorCupon] = useState(null);

  // Busca el cupón en Firestore por su código y, si existe, lo aplica
  const manejarCupon = async (e) => {
    e.preventDefault();
    const codigoLimpio = codigo.trim().toUpperCase();
    setErrorCupon(null);
    if (codigoLimpio === '') {
      setErrorCupon('Ingresá el código del cupón.');
      return;
    }
    setBuscandoCupon(true);
    try {
      const resp = await getDocs(query(collection(db, COLECCION_CUPONES), where('codigo', '==', codigoLimpio)));
      if (resp.empty) {
        setErrorCupon('El cupón no existe.');
        return;
      }
      const { porcentaje } = resp.docs[0].data();
      aplicarCupon({ codigo: codigoLimpio, porcentaje: Number(porcentaje) });
      setCodigo('');
      toast.success(`Cupón ${codigoLimpio} aplicado: ${porcentaje}% de descuento`);
    } catch (error) {
      console.error(error);
      setErrorCupon('No pudimos validar el cupón. Intentá de nuevo.');
    } finally {
      setBuscandoCupon(false);
    }
  };

  const finalizarCompra = () => {
    toast.success('¡Gracias por tu compra!');
    clearCart();
    navigate('/');
  };

  const vaciarCarrito = () => {
    if (window.confirm('¿Querés vaciar el carrito?')) {
      clearCart();
      toast.info('Carrito vacío');
    }
  };

  // Si el carrito está vacío, mostramos un mensaje y un botón para volver
  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <Seo titulo="Carrito" />
        <Alert variant="light" className="text-center p-5">
          <FaShoppingBag size={48} className="mb-3 text-muted" aria-hidden="true" />
          <h1 className="h3">El carrito está vacío</h1>
          <p>Agregá productos para continuar la compra.</p>
          <Button as={Link} to="/productos" variant="primary">
            Ver productos
          </Button>
        </Alert>
      </Container>
    );
  }

  // Si hay productos, los mostramos con las opciones de finalizar, eliminar y vaciar
  return (
    <Container className="py-4">
      <Seo titulo="Carrito" />
      <Panel>
        <h1 className="h2 mb-4">Carrito de compras</h1>

        <Table responsive hover className="align-middle">
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col" className="text-center">Cantidad</th>
              <th scope="col" className="text-end">Precio unitario</th>
              <th scope="col" className="text-end">Subtotal</th>
              <th scope="col"><span className="visually-hidden">Acciones</span></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img src={item.imagen} alt="" width="48" height="48" style={{ objectFit: 'contain' }} />
                    <span>{item.nombre}</span>
                  </div>
                </td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-end">{formatearPrecio(item.precio)}</td>
                <td className="text-end fw-bold">{formatearPrecio(item.precio * item.quantity)}</td>
                <td className="text-end">
                  <BotonEliminar onClick={() => removeItem(item.id)} aria-label={`Eliminar ${item.nombre} del carrito`}>
                    <FaTrash />
                    <span className="d-none d-md-inline">Eliminar</span>
                  </BotonEliminar>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start gap-3 mt-3">
          <div style={{ maxWidth: 360 }} className="w-100">
            {cupon ? (
              <Alert variant="success" className="d-flex justify-content-between align-items-center py-2 m-0">
                <span>
                  <FaTicketAlt className="me-2" aria-hidden="true" />
                  Cupón <strong>{cupon.codigo}</strong> ({cupon.porcentaje}% OFF)
                </span>
                <Button variant="link" size="sm" className="text-danger p-0" onClick={quitarCupon} aria-label="Quitar cupón">
                  <FaTimes />
                </Button>
              </Alert>
            ) : (
              <Form onSubmit={manejarCupon} noValidate>
                <Form.Label htmlFor="cupon-codigo" className="small mb-1">
                  ¿Tenés un cupón?
                </Form.Label>
                <InputGroup>
                  <Form.Control
                    id="cupon-codigo"
                    placeholder="Código"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    isInvalid={Boolean(errorCupon)}
                  />
                  <Button type="submit" variant="outline-primary" disabled={buscandoCupon}>
                    {buscandoCupon ? <Spinner as="span" animation="border" size="sm" role="status" aria-label="Validando" /> : 'Aplicar'}
                  </Button>
                  <Form.Control.Feedback type="invalid">{errorCupon}</Form.Control.Feedback>
                </InputGroup>
              </Form>
            )}
          </div>

          <div className="text-md-end">
            {cupon && (
              <>
                <p className="m-0">Subtotal: {formatearPrecio(getCartTotal())}</p>
                <p className="m-0 text-success">
                  Descuento ({cupon.porcentaje}%): −{formatearPrecio(getDescuento())}
                </p>
              </>
            )}
            <h2 className="h4 m-0">Total a pagar: {formatearPrecio(getTotalConDescuento())}</h2>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-end gap-2 mt-3">
          <Button variant="outline-danger" onClick={vaciarCarrito}>
            <FaTrash className="me-2" />
            Vaciar carrito
          </Button>
          <Button variant="success" size="lg" onClick={finalizarCompra}>
            <FaCheck className="me-2" />
            Finalizar compra
          </Button>
        </div>
      </Panel>
    </Container>
  );
}
