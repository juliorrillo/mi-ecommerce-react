// Tarjeta de contacto de un integrante del equipo (ejercicio Clase 9)
import { FaLinkedin } from 'react-icons/fa';

export default function TarjetaUsuario({ nombre, rol, fotoURL, linkedinURL }) {
  return (
    <div className="tarjeta-equipo h-100">
      <img src={fotoURL} alt={`Foto de ${nombre}`} className="tarjeta-equipo__foto" loading="lazy" />
      <div className="text-start">
        <h3 className="h6 m-0">{nombre}</h3>
        <p className="small text-muted m-0">{rol}</p>
        {linkedinURL && (
          <a
            href={linkedinURL}
            target="_blank"
            rel="noopener noreferrer"
            className="small"
            aria-label={`Perfil de LinkedIn de ${nombre}`}
          >
            <FaLinkedin className="me-1" aria-hidden="true" />
            LinkedIn
          </a>
        )}
      </div>
    </div>
  );
}
