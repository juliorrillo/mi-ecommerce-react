// src/componentes/ui/Estilos.js
// Componentes con styled-components reutilizables (Clases 13 y 14).
import styled from 'styled-components';

// Botón base para las acciones de los paneles de gestión
export const BotonAccion = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background-color: transparent;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 6px 12px;
  cursor: pointer;
  margin-left: 8px;
  font-size: 0.9rem;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }

  &:focus-visible {
    outline: 2px solid #0d6efd;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

export const BotonEditar = styled(BotonAccion)`
  border-color: #0d6efd;
  color: #0d6efd;

  &:hover {
    background-color: #0d6efd;
    color: white;
  }
`;

export const BotonEliminar = styled(BotonAccion)`
  border-color: #dc3545;
  color: #dc3545;

  &:hover {
    background-color: #dc3545;
    color: white;
  }
`;

// Ítems de las listas de gestión
export const ListaGestion = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
`;

export const ProductoItem = styled.li`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
  background-color: #fff;
  transition: background-color 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f8f9fa;
  }
`;

export const ProductoInfo = styled.span`
  flex: 1 1 220px;
  font-size: 1rem;
  text-align: left;
`;

// Tarjeta para el detalle y otras secciones
export const Panel = styled.section`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
`;
