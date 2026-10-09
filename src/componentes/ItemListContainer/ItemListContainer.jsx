import { useState, useEffect } from 'react';
import Item from '../Productos/Item';

export default function ItemListContainer() {
  // Estados para guardar los productos y manejar la carga
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Simulamos la llamada a la API apuntando a nuestro archivo en public/
    fetch('/data/productos.json')
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
      })
      .catch((error) => console.error("Error al cargar:", error))
      .finally(() => setCargando(false));
  }, []); // El array vacío asegura que se ejecute solo una vez al montar

  if (cargando) {
    return <h2 style={{ textAlign: 'center' }}>Cargando catálogo...</h2>;
  }

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Nuestro Catálogo</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* Mapeamos el array de productos y por cada uno renderizamos un Item */}
        {productos.map((prod) => (
          <Item key={prod.id} {...prod} />
        ))}
      </div>
    </div>
  );
}