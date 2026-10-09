export function FormularioProducto({ datosForm, manejarCambio, manejarEnvio }) {
  const formStyle = {
    display: 'flex', flexDirection: 'column', maxWidth: '400px',
    margin: '3rem auto', padding: '1.5rem', border: '1px solid #ddd',
    borderRadius: '8px', gap: '16px', backgroundColor: 'white'
  };

  return (
    <form style={formStyle} onSubmit={manejarEnvio}>
      <h3 style={{ textAlign: 'center', margin: 0 }}>Agregar Nuevo Producto</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label>Nombre del Producto:</label>
        <input 
          type="text" 
          name="nombre" 
          placeholder="Ej: Teclado Mecánico" 
          value={datosForm.nombre} 
          onChange={manejarCambio} 
          required 
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label>Precio: $</label>
        <input 
          type="number" 
          name="precio" 
          placeholder="Ej: 95000" 
          value={datosForm.precio} 
          onChange={manejarCambio} 
          required 
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <label>Stock:</label>
        <input 
          type="number" 
          name="stock" 
          placeholder="Ej: 5" 
          value={datosForm.stock} 
          onChange={manejarCambio} 
          required 
        />
      </div>

      <button type="submit" style={{ padding: '10px', backgroundColor: '#8DE2D6', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
        Guardar Producto
      </button>
    </form>
  );
}