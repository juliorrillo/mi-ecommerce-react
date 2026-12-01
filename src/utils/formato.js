// Formatea un número como precio en pesos argentinos: $ 1.200.000
const formateador = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

export function formatearPrecio(valor) {
  return formateador.format(Number(valor) || 0);
}
