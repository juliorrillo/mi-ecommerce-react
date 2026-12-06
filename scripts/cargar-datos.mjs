import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, addDoc, doc, setDoc, updateDoc, deleteDoc, limit, query } from 'firebase/firestore';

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
  { nombre: 'Notebook Pro', categoria: 'Tecnología', precio: 1200000, stock: 15, imagen: '/images/notebook.webp', oferta: false },
  { nombre: 'Monitor Curvo', categoria: 'Tecnología', precio: 450000, stock: 25, imagen: '/images/monitor.webp', oferta: true },
  { nombre: 'Teclado Mecánico', categoria: 'Tecnología', precio: 85000, stock: 50, imagen: '/images/teclado_mecanico.webp', oferta: false },
  { nombre: 'Auriculares Bluetooth', categoria: 'Tecnología', precio: 65000, stock: 40, imagen: img('Auriculares'), oferta: true },
  { nombre: 'Cafetera de Filtro', categoria: 'Hogar', precio: 98000, stock: 12, imagen: img('Cafetera'), oferta: true },
  { nombre: 'Juego de Sábanas', categoria: 'Hogar', precio: 42000, stock: 30, imagen: img('Sábanas'), oferta: false },
  { nombre: 'Lámpara de Escritorio', categoria: 'Hogar', precio: 35000, stock: 22, imagen: img('Lámpara'), oferta: false },
  { nombre: 'Pelota de Fútbol', categoria: 'Deportes', precio: 38000, stock: 35, imagen: img('Pelota'), oferta: false },
  { nombre: 'Mat de Yoga', categoria: 'Deportes', precio: 29000, stock: 18, imagen: img('Mat de yoga'), oferta: false },
  { nombre: 'Buzo con Capucha', categoria: 'Indumentaria', precio: 55000, stock: 20, imagen: img('Buzo'), oferta: false },
  { nombre: 'Zapatillas Urbanas', categoria: 'Indumentaria', precio: 120000, stock: 14, imagen: img('Zapatillas'), oferta: true },
  { nombre: 'Gorra Bordada', categoria: 'Indumentaria', precio: 18000, stock: 45, imagen: img('Gorra'), oferta: false },
];

const avatar = (nombre) => `https://ui-avatars.com/api/?background=0D8ABC&color=fff&name=${encodeURIComponent(nombre)}`;

const EQUIPO = [
  { nombre: 'Julián Orrillo', rol: 'Desarrollador Frontend', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Julián Orrillo') },
  { nombre: 'Julián Orrillo', rol: 'Diseñador UX/UI', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Julián Orrillo') },
  { nombre: 'Julián Orrillo', rol: 'Product Owner', linkedinURL: 'https://www.linkedin.com/', fotoURL: avatar('Julián Orrillo') },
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
  if (process.argv.includes('--marcar-ofertas')) {
    const enOferta = new Set(PRODUCTOS.filter((p) => p.oferta).map((p) => p.nombre));
    const actuales = await getDocs(collection(db, 'productos'));
    let marcados = 0;
    for (const d of actuales.docs) {
      const datos = d.data();
      if (enOferta.has(datos.nombre)) {
        await updateDoc(d.ref, { oferta: true });
        marcados++;
      } else if (datos.oferta === undefined) {
        await updateDoc(d.ref, { oferta: false });
      }
    }
    console.log(`✔ "productos": ${marcados} marcados en oferta, el resto con oferta: false.`);
  }

  if (process.argv.includes('--reset-equipo')) {
    const actuales = await getDocs(collection(db, 'equipo'));
    for (const d of actuales.docs) await deleteDoc(d.ref);
    console.log(`- "equipo": ${actuales.size} documentos borrados.`);
  }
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
