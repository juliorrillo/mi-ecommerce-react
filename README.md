# TalentoLab E-Commerce

E-commerce hecho con **React + Vite** y **Firebase** (Firestore + Authentication), proyecto final de la cursada de React de Talento Tech.

## Funcionalidades

- **Inicio**: productos en oferta (`ItemListContainer` filtrando por el campo `oferta: true`).
- **Productos** (`/productos`): todos los productos de Firestore, con búsqueda en tiempo real y paginación "Cargar más / Ver menos".
- **Detalle** (`/producto/:id`): lectura por ID, con título y descripción dinámicos (React Helmet).
- **Nosotros** (`/nosotros`): el equipo, leído de la colección `equipo`.
- **Carrito** con Context API: agregar desde la card (sin superar el stock), eliminar producto, vaciar y finalizar compra.
- **Login, registro y perfil** con Firebase Authentication (`AuthContext`).
- **Rutas protegidas**: `/perfil` requiere sesión; `/alta` y `/admin/cupones` requieren rol `admin`.
- **CRUD de productos** (`/alta`): alta y edición con validaciones (nombre y categoría obligatorios, precio > 0, stock entero ≥ 0, imagen obligatoria), listado con botones **Editar** y **Eliminar**.
- **Cupones** (`/admin/cupones`): alta y baja.
- **Estados de carga y errores**: spinners mientras se leen los datos y mensajes si falla la comunicación con Firebase.
- **Diseño responsivo** (mobile-first) con React-Bootstrap, flex y `flex-wrap`, styled-components, React Icons, React Toastify y etiquetas ARIA.

## Tecnologías

React 19 · Vite · React Router · Firebase (Firestore, Authentication) · React-Bootstrap · styled-components · React Icons · React Toastify · react-helmet-async

## Instalación y ejecución local

Requisitos: **Node.js 20 o superior** y npm.

```bash
git clone https://github.com/juliorrillo/mi-ecommerce-react.git
cd mi-ecommerce-react
npm install
```

### Configurar Firebase

1. En la [consola de Firebase](https://console.firebase.google.com/), crear un proyecto y registrar una **app web** (`</>`).
2. **Firestore Database** → Crear base de datos → *modo de prueba*.
3. **Authentication** → Comenzar → **Método de acceso** → habilitar **Correo electrónico/contraseña**.
4. Copiar `.env.example` como `.env.local` y completar con los datos de la app web:
   ```bash
   cp .env.example .env.local
   ```

### Cargar datos de ejemplo

```bash
npm run cargar-datos
```

Carga 12 productos en 4 categorías (4 en oferta) y el equipo, solo si las colecciones están vacías.

Para crear un **administrador**: registrar un usuario desde la app (`/registro`), copiar su UID en *Authentication → Usuarios* y ejecutar:

```bash
npm run cargar-datos -- --admin=UID_DEL_USUARIO
```

Otras opciones del script:

- `--marcar-ofertas`: agrega el campo `oferta` a productos cargados antes de que existiera.
- `--reset-equipo`: borra el equipo y lo vuelve a cargar.

### Ejecutar

```bash
npm run dev
```

La app queda en http://localhost:5173.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run lint` | ESLint |
| `npm run cargar-datos` | Carga de datos de ejemplo en Firestore |

## Estructura de Firestore

| Colección | Campos |
|---|---|
| `productos` | `nombre`, `categoria`, `precio`, `stock`, `imagen` (URL), `oferta` (boolean) |
| `equipo` | `nombre`, `rol`, `linkedinURL`, `fotoURL` |
| `cupones` | `codigo`, `porcentaje` |
| `usuarios` | ID = UID del usuario, `rol: "admin"` |

## Estructura del proyecto

```
src/
├── componentes/
│   ├── Cart/                 Carrito
│   ├── Gestion/              Panel de productos (admin)
│   ├── GestionCupones/       Panel de cupones (admin)
│   ├── FormularioContainer/  Lógica del formulario (alta/edición/validación)
│   ├── FormularioProducto/   Formulario presentacional
│   ├── Inicio/               Portada + ofertas
│   ├── ItemListContainer/    Listado de productos (todos / ofertas)
│   ├── ItemDetailContainer/  Detalle por ID
│   ├── Login/                Login y registro
│   ├── Nosotros/             Equipo
│   ├── Perfil/               Perfil del usuario
│   ├── ProtectedRoute/       Rutas protegidas por sesión y rol
│   ├── Productos/            Card y vista de detalle
│   ├── layout/               Header, Footer, Layout
│   └── ui/                   Componentes reutilizables (spinner, búsqueda, contador, SEO)
├── context/                  AuthContext, CartContext, SearchContext
├── firebase/config.js        Inicialización de Firebase y nombres de colecciones
└── utils/                    Formato de precios
```

## Despliegue

- **Vercel**: `vercel.json` redirige todas las rutas a `index.html` para que funcione React Router.
- **Netlify**: `public/_redirects` cumple la misma función.

En ambos hay que cargar las variables `VITE_FIREBASE_*` del `.env.local` en la configuración del sitio, y agregar el dominio publicado en *Firebase → Authentication → Configuración → Dominios autorizados*.

## Reglas de seguridad

El modo de prueba de Firestore vence a los 30 días. En `firestore.rules` hay reglas listas para pegar en *Firestore → Reglas*: lectura pública de productos y equipo, y escritura solo para administradores.
