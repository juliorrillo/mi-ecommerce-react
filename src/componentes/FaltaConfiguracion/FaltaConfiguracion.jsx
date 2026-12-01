// Se muestra cuando todavía no se cargaron las credenciales de Firebase en .env.local
export default function FaltaConfiguracion() {
  return (
    <div className="container py-5" style={{ maxWidth: 680 }}>
      <div className="alert alert-warning">
        <h1 className="h4">Falta configurar Firebase</h1>
        <p>
          Copiá el archivo <code>.env.example</code> como <code>.env.local</code>, completá los datos de tu proyecto
          de Firebase (Configuración del proyecto → Tus apps → SDK) y reiniciá <code>npm run dev</code>.
        </p>
        <p className="mb-0">Los pasos completos están en el README.</p>
      </div>
    </div>
  );
}
