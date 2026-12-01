# TalentoLab E-Commerce

E-commerce hecho con React + Vite y Firebase (Firestore + Authentication) para la cursada de React de Talento Tech.

## Funcionalidades

- **Catálogo** desde Firestore (`/productos-nacionales`) con grilla responsiva (React-Bootstrap), búsqueda en tiempo real y paginador "Cargar más / Ver menos". También queda el catálogo local de `productos.json` en `/productos`.
- **Detalle de producto** por ID de Firebase, con título y descripción dinámicos (React Helmet).
- **Carrito** global con Context: el contador recuerda cuántas unidades ya hay en el carrito, eliminar producto, vaciar y finalizar compra.
- **Login, registro y perfil** con Firebase Authentication y cierre de sesión.
- **Roles**: los usuarios con `rol: "admin"` en la colección `usuarios` ven y acceden a la gestión.
- **CRUD de productos** (`/alta`, solo admin): alta, edición y baja con validación.
- **Cupones de descuento** (`/admin/cupones`, solo admin): alta, listado y baja.
- **Footer** con el equipo cargado desde la colección `equipo`.
- UI con React-Bootstrap, styled-components, React Icons, React Toastify y etiquetas ARIA.

## Puesta en marcha

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. En la [consola de Firebase](https://console.firebase.google.com/):
   - Crear el proyecto y registrar una **app web** (`</>`).
   - **Firestore Database** → Crear base de datos → *modo de prueba*.
   - **Authentication** → Comenzar → habilitar *Correo electrónico y contraseña* → en *Users*, crear el usuario admin (ej: `admin@gmail.com` / `admin1234`) y copiar su **UID**.
3. Copiar `.env.example` como `.env.local` y completar los datos de la app web.
4. Cargar datos de ejemplo (12 productos en 4 categorías + 3 integrantes del equipo) y marcar al admin:
   ```bash
   npm run cargar-datos -- --admin=UID_DEL_ADMIN
   ```
   (También se pueden cargar a mano desde la consola: colección `productos` con `nombre`, `categoria`, `precio`, `stock`, `imagen`; colección `equipo` con `nombre`, `rol`, `linkedinURL`, `fotoURL`; y en `usuarios` un documento cuyo ID sea el UID del admin con el campo `rol: "admin"`.)
5. Levantar el proyecto:
   ```bash
   npm run dev
   ```

### Reglas de seguridad

El modo de prueba vence a los 30 días. En `firestore.rules` hay reglas listas para pegar en *Firestore → Reglas*: lectura pública de productos y equipo, y escritura solo para administradores.

## Colecciones de Firestore

| Colección   | Campos                                           |
|-------------|--------------------------------------------------|
| `productos` | `nombre`, `categoria`, `precio`, `stock`, `imagen` |
| `equipo`    | `nombre`, `rol`, `linkedinURL`, `fotoURL`        |
| `cupones`   | `codigo`, `porcentaje`                           |
| `usuarios`  | ID = UID del usuario, `rol` (`"admin"`)          |

Los nombres se cambian en `src/firebase/config.js`.

## Scripts

- `npm run dev` — servidor de desarrollo
- `npm run build` — build de producción en `dist/`
- `npm run lint` — ESLint
- `npm run cargar-datos` — carga masiva de datos de ejemplo

## Despliegue

`vercel.json` ya redirige todas las rutas a `index.html`, para que React Router funcione al recargar. En Vercel/Netlify hay que cargar las mismas variables `VITE_FIREBASE_*` del `.env.local`.
