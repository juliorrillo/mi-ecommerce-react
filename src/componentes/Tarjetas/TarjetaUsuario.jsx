export default function TarjetaUsuario({ nombre, profesion }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '10px',
      margin: '10px',
      backgroundColor: 'white',
      minWidth: '150px'
    }}>
      <h3 style={{ margin: '0 0 5px 0' }}>{nombre}</h3>
      <p style={{ margin: 0, fontSize: '14px', color: '#555' }}>{profesion}</p>
    </div>
  );
}