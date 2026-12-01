// src/firebase/config.js
// Configuración de Firebase (Clase 9).
// Los datos se leen desde el archivo .env.local (ver .env.example)
// para no tener las credenciales escritas en el código.
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Si falta la configuración, la app muestra un aviso en lugar de romperse.
export const firebaseConfigurado = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = firebaseConfigurado ? initializeApp(firebaseConfig) : null;

// Exportamos la base de datos y el servicio de autenticación
// para usarlos desde cualquier componente.
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;

// Nombres de las colecciones de Firestore, en un solo lugar.
// Si en tu consola de Firebase usaste otro nombre (ej: "Productos nacionales"), cambialo acá.
export const COLECCION_PRODUCTOS = 'productos';
export const COLECCION_EQUIPO = 'equipo';
export const COLECCION_CUPONES = 'cupones';
export const COLECCION_USUARIOS = 'usuarios';
