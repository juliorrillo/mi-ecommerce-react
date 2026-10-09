import TarjetaUsuario from '../Tarjetas/TarjetaUsuario';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#8DE2D6", padding: "20px", textAlign: "center", marginTop: "20px" }}>
      <p>&copy; 2026 TalentoLab E-Commerce</p>
      
      {/* Contenedor para las tarjetas */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        <TarjetaUsuario nombre="Julián" profesion="Product Owner" />
        <TarjetaUsuario nombre="Julián" profesion="Desarrollador" />
        <TarjetaUsuario nombre="Julián" profesion="Diseñadora UX/UI" />
      </div>
    </footer>
  );
}