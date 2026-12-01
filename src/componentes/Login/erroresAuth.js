// Traduce los códigos de error de Firebase Authentication a mensajes en español
const MENSAJES = {
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/wrong-password': 'Email o contraseña incorrectos.',
  'auth/user-not-found': 'Email o contraseña incorrectos.',
  'auth/invalid-email': 'El email no es válido.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá un momento y volvé a probar.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu internet.',
  'auth/configuration-not-found': 'El login con email no está habilitado en Firebase (Authentication → Correo electrónico/contraseña).',
  'auth/operation-not-allowed': 'El login con email no está habilitado en Firebase (Authentication → Correo electrónico/contraseña).',
};

export function mensajeErrorAuth(codigo) {
  return MENSAJES[codigo] ?? 'Ocurrió un error. Verificá los datos e intentá nuevamente.';
}
