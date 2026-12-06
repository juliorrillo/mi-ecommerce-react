import { Helmet } from 'react-helmet-async';

const NOMBRE_TIENDA = 'TalentoLab E-Commerce';

export default function Seo({ titulo, descripcion }) {
  return (
    <Helmet>
      <title>{titulo ? `${titulo} | ${NOMBRE_TIENDA}` : NOMBRE_TIENDA}</title>
      {descripcion && <meta name="description" content={descripcion} />}
    </Helmet>
  );
}
