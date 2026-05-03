import ListaCompras from './ListaCompras';

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      paddingTop: '60px',
      minHeight: '100vh',
      background: '#f8fafc',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{ marginBottom: '32px', color: '#0f172a', fontSize: '1.75rem' }}>Mi Carrito</h1>
      <ListaCompras />
    </div>
  );
}

export default App;
