import { useState, useEffect } from 'react';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { toast } from 'react-toastify';
import { db, COLECCION_PRODUCTOS } from '../../firebase/config';
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';

const estadoInicialForm = {
  nombre: '',
  categoria: '',
  precio: '',
  stock: '',
  imagen: '',
  oferta: false,
};

// Opcional: si está configurada, el formulario también permite subir archivos a Imgbb
const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY;

// Sube una imagen a Imgbb y devuelve su URL pública
async function subirImagen(archivo) {
  const formData = new FormData();
  formData.append('image', archivo);
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: 'POST',
    body: formData,
  });
  const data = await response.json();
  if (!data.success) throw new Error('La subida de la imagen falló.');
  return data.data.url;
}

// Devuelve un mensaje de error, o null si los datos son válidos
function validar(datos, tieneArchivo) {
  if (datos.nombre.trim() === '') return 'El nombre no puede estar vacío.';
  if (datos.categoria.trim() === '') return 'Elegí o escribí una categoría.';
  const precio = Number(datos.precio);
  if (datos.precio === '' || Number.isNaN(precio) || precio <= 0) {
    return 'El precio debe ser un número mayor a cero.';
  }
  const stock = Number(datos.stock);
  if (datos.stock === '' || !Number.isInteger(stock) || stock < 0) {
    return 'El stock debe ser un número entero, cero o mayor.';
  }
  if (!tieneArchivo && datos.imagen.trim() === '') return 'Ingresá la URL de la imagen del producto.';
  return null;
}

export default function FormularioContainer({ productoAEditar, onGuardado, onCancelar, categorias }) {
  const [datosForm, setDatosForm] = useState(estadoInicialForm);
  const [imagenFile, setImagenFile] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [inputKey, setInputKey] = useState(0); // para limpiar el input de archivo

  // Clase 11: cuando cambia el producto a editar, poblamos (o reseteamos) el formulario
  useEffect(() => {
    if (productoAEditar) {
      const { nombre = '', categoria = '', precio = '', stock = '', imagen = '', oferta = false } = productoAEditar;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sincronización pedida en la consigna
      setDatosForm({ nombre, categoria, precio: String(precio), stock: String(stock), imagen, oferta: Boolean(oferta) });
    } else {
      setDatosForm(estadoInicialForm);
    }
    setImagenFile(null);
    setInputKey((k) => k + 1);
  }, [productoAEditar]);

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target;
    setDatosForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files?.[0] ?? null);
  };

  const resetear = () => {
    setDatosForm(estadoInicialForm);
    setImagenFile(null);
    setInputKey((k) => k + 1);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    // Validación manual: si falla, avisamos con alert y no enviamos nada a Firebase
    const error = validar(datosForm, Boolean(imagenFile));
    if (error) {
      alert(error);
      return;
    }
    if (imagenFile && !IMGBB_API_KEY) {
      alert('Para subir archivos falta configurar VITE_IMGBB_API_KEY en .env.local. Usá la URL de la imagen.');
      return;
    }

    setEnviando(true);
    try {
      // Si se eligió un archivo (opcional) lo subimos a Imgbb; si no, usamos la URL escrita
      let urlImagen = datosForm.imagen.trim();
      if (imagenFile) urlImagen = await subirImagen(imagenFile);

      const productoFinal = {
        nombre: datosForm.nombre.trim(),
        categoria: datosForm.categoria.trim(),
        precio: Number(datosForm.precio),
        stock: Number(datosForm.stock),
        imagen: urlImagen,
        oferta: datosForm.oferta,
      };

      if (productoAEditar) {
        // Update
        await updateDoc(doc(db, COLECCION_PRODUCTOS, productoAEditar.id), productoFinal);
        toast.success('Producto actualizado con éxito.');
      } else {
        // Create
        await addDoc(collection(db, COLECCION_PRODUCTOS), productoFinal);
        toast.success('Producto guardado con éxito.');
      }

      resetear();
      onGuardado?.();
    } catch (err) {
      console.error('Error en el proceso de envío:', err);
      toast.error('Hubo un error al guardar el producto. Intentá de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarCambioImagen={manejarCambioImagen}
      manejarEnvio={manejarEnvio}
      modoEdicion={!!productoAEditar}
      onCancelar={onCancelar}
      enviando={enviando}
      inputKey={inputKey}
      categorias={categorias}
      permiteSubirArchivo={Boolean(IMGBB_API_KEY)}
    />
  );
}
