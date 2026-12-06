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

export const firebaseConfigurado = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

const app = firebaseConfigurado ? initializeApp(firebaseConfig) : null;


export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;


export const COLECCION_PRODUCTOS = 'productos';
export const COLECCION_EQUIPO = 'equipo';
export const COLECCION_CUPONES = 'cupones';
export const COLECCION_USUARIOS = 'usuarios';
