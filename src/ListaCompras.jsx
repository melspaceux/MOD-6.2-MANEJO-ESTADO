import { useState } from "react";

function ListaCompras() {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState("");

  const agregarProducto = () => {
    if (nuevoProducto.trim() !== "") {
      setProductos([...productos, nuevoProducto]);
      setNuevoProducto("");
    }
  };

  const eliminarProducto = (index) => {
    setProductos(productos.filter((_, i) => i !== index));
  };

  return (
    <div style={{
      background: '#fff',
      padding: '24px',
      borderRadius: '8px',
      width: '100%',
      maxWidth: '350px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <h2 style={{ marginBottom: '16px', color: '#1e293b', fontSize: '1.25rem' }}>Lista de Compras</h2>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          value={nuevoProducto}
          onChange={(e) => setNuevoProducto(e.target.value)}
          placeholder="Añadir producto..."
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            outline: 'none',
            fontSize: '0.95rem'
          }}
        />
        <button 
          onClick={agregarProducto}
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: 'none',
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          Agregar
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {productos.length === 0 && (
          <p style={{ color: '#64748b', textAlign: 'center', fontSize: '0.9rem' }}>No hay productos</p>
        )}
        {productos.map((producto, index) => (
          <li key={index} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 0',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <span style={{ color: '#334155' }}>{producto}</span>
            <button 
              onClick={() => eliminarProducto(index)}
              style={{
                background: 'none',
                color: '#ef4444',
                border: 'none',
                padding: '4px 8px',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCompras;
