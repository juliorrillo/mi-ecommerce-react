const formateador = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 2,
});

export function formatearPrecio(valor) {
  return formateador.format(Number(valor) || 0);
}
