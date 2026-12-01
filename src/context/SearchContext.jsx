// src/context/SearchContext.jsx (Clase 13: búsqueda global)
import { createContext, useState, useContext } from 'react';

const SearchContext = createContext();

export function SearchProvider({ children }) {
  const [busqueda, setBusqueda] = useState('');
  return (
    <SearchContext.Provider value={{ busqueda, setBusqueda }}>{children}</SearchContext.Provider>
  );
}

export function useSearch() {
  return useContext(SearchContext);
}

// Filtra una lista de productos por nombre, sin distinguir mayúsculas/minúsculas.
export function filtrarPorNombre(productos, termino) {
  const t = termino.trim().toLowerCase();
  if (!t) return productos;
  return productos.filter((prod) => (prod.nombre ?? '').toLowerCase().includes(t));
}
