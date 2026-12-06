import { useState, useContext, createContext } from 'react';

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};

// 3. El componente Provider que envuelve a la app
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cupon, setCupon] = useState(null);

  const addToCart = (product, quantity) => {
    setCart((prevCart) => {
      const itemInCart = prevCart.find((item) => item.id === product.id);
      if (itemInCart) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const getCantidadActual = (productId) => {
    const item = cart.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  const removeItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Clase 9: verificar si un producto ya está en el carrito
  const isInCart = (productId) => cart.some((item) => item.id === productId);

  const clearCart = () => {
    setCart([]);
    setCupon(null);
  };

  const getCartQuantity = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  const getCartTotal = () => cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);

  // Cupón de descuento: { codigo, porcentaje }
  const aplicarCupon = (nuevoCupon) => setCupon(nuevoCupon);

  const quitarCupon = () => setCupon(null);

  const getDescuento = () => (cupon ? (getCartTotal() * cupon.porcentaje) / 100 : 0);

  const getTotalConDescuento = () => getCartTotal() - getDescuento();

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        getCantidadActual,
        removeItem,
        isInCart,
        clearCart,
        getCartQuantity,
        getCartTotal,
        cupon,
        aplicarCupon,
        quitarCupon,
        getDescuento,
        getTotalConDescuento,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
