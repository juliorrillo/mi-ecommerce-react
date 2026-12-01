// Carga masiva de datos de ejemplo en Firestore.
//
// Uso:
//   npm run cargar-datos                      -> carga productos y equipo (solo si las colecciones están vacías)
//   npm run cargar-datos -- --admin=<UID>     -> además marca a ese usuario como admin en "usuarios"
//
// Necesita que Firestore esté en "modo de prueba" (o con reglas que permitan escribir),
// y lee la configuración desde .env.local.
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, addDoc, doc, setDoc, limit, query } from 'firebase/firestore';

function leerEnv() {
  let texto;
  try {
    texto = readFileSync(new URL('../.env.local', import.meta.url), 'utf8');
  } catch {
    console.error('No encontré .env.local. Copiá .env.example como .env.local y completalo.');
    process.exit(1);
  }
  const env = {};
  for (const linea of texto.split('\n')) {
    const m = linea.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return env;
}

const env = leerEnv();
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
});
const db = getFirestore(app);

const img = (texto) => `https://placehold.co/600x450/8DE2D6/222?text=${encodeURIComponent(texto)}`;

const PRODUCTOS = [
  { nombre: 'Notebook Pro', categoria: 'Tecnología', precio: 1200000, stock: 15, imagen: '/images/notebook.webp' },
  { nombre: 'Monitor Curvo', categoria: 'Tecnología', precio: 450000, stock: 25, imagen: '/images/monitor.webp' },
  { nombre: 'Teclado Mecánico', categoria: 'Tecnología', precio: 85000, stock: 50, imagen: '/images/teclado_mecanico.webp' },
  { nombre: 'Auriculares Bluetooth', categoria: 'Tecnología', precio: 65000, stock: 40, imagen: img('Auriculares') },
  { nombre: 'Cafetera de Filtro', categoria: 'Hogar', precio: 98000, stock: 12, imagen: img('Cafetera') },
  { nombre: 'Juego de Sábanas', categoria: 'Hogar', precio: 42000, stock: 30, imagen: img('Sábanas') },
  { nombre: 'Lámpara de Escritorio', categoria: 'Hogar', precio: 35000, stock: 22, imagen: img('Lámpara') },
  { nombre: 'Pelota de Fútbol', categoria: 'Deportes', precio: 38000, stock: 35, imagen: img('Pelota') },
  { nombre: 'Mat de Yoga', categoria: 'Deportes', precio: 29000, stock: 18, imagen: img('Mat de yoga') },
  { nombre: 'Buzo con Capucha', categoria: 'Indumentaria', precio: 55000, stock: 20, imagen: img('Buzo') },
  { nombre: 'Zapatillas Urbanas', categoria: 'Indumentaria', precio: 120000, stock: 14, imagen: img('Zapatillas') },
  { nombre: 'Gorra Bordada', categoria: 'Indumentaria', precio: 18000, stock: 45, imagen: img('Gorra') },
];

const avatar = (nombre) => `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(nombre)}`;

const EQUIPO = [
  { nombre: 'Julián Pérez', rol: 'Desarrollador Frontend', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Julián Pérez') },
  { nombre: 'Ana Gómez', rol: 'Diseñadora UX/UI', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Ana Gómez') },
  { nombre: 'Martín López', rol: 'Product Owner', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Martín López') },
];

async function cargarSiVacia(nombre, datos) {
  const ref = collection(db, nombre);
  const existentes = await getDocs(query(ref, limit(1)));
  if (!existentes.empty) {
    console.log(`- "${nombre}" ya tiene datos, no cargo nada.`);
    return;
  }
  for (const item of datos) await addDoc(ref, item);
  console.log(`✔ "${nombre}": ${datos.length} documentos cargados.`);
}

try {
  await cargarSiVacia('productos', PRODUCTOS);
  await cargarSiVacia('equipo', EQUIPO);

  const argAdmin = process.argv.find((a) => a.startsWith('--admin='));
  if (argAdmin) {
    const uid = argAdmin.split('=')[1];
    await setDoc(doc(db, 'usuarios', uid), { rol: 'admin' }, { merge: true });
    console.log(`✔ Usuario ${uid} marcado como admin.`);
  }
  console.log('Listo.');
  process.exit(0);
} catch (error) {
  console.error('Error cargando datos:', error.message);
  console.error('¿Firestore está en modo de prueba? ¿Los datos de .env.local son correctos?');
  process.exit(1);
}
