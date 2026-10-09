import { useState } from 'react';
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';

export default function FormularioContainer() {
  // 1. Estado inicial del formulario
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: ''
  });

  // 2. Función que captura lo que el usuario escribe
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: value
    });
  };

  // 3. Función que se ejecuta al darle al botón submit
  const manejarEnvio = (evento) => {
    evento.preventDefault();
    console.log('Enviando los siguientes datos a la API:', datosForm);
    alert('¡Producto simulado correctamente! Revisá la consola.');
    
    // Vaciamos el formulario después de enviarlo
    setDatosForm({ nombre: '', precio: '', stock: '' });
  };

  // 4. Renderizamos el presentacional pasándole todo por props
  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
    />
  );
}