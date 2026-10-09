import { Link } from 'react-router-dom';
import styles from './Item.module.css'; // Importamos el CSS Module

export default function Item({ id, nombre, precio, stock, imagen }) {
  return (
    <div className={styles.card}>
      <img src={imagen} alt={nombre} className={styles.image} />
      <h3>{nombre}</h3>
      <p style={{ fontWeight: 'bold' }}>Precio: ${precio}</p>
      <p style={{ fontSize: '14px', color: '#555' }}>Stock disponible: {stock}</p>
      
      <Link to={`/producto/${id}`} className={styles.button}>
        Ver detalle
      </Link>
    </div>
  );
}