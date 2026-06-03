type Vista = 'empleados' | 'departamentos';

interface Props {
  vistaActual: Vista;
  cambiarVista: (v: Vista) => void;
}

export default function Navbar({ vistaActual, cambiarVista }: Props) {
  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid #e0e0e0',
      padding: '0 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 60,
    }}>
      <span style={{ fontWeight: 700, color: '#0d9488', fontSize: 18 }}>
        Gestión Empresarial
      </span>
      <div>
        <button onClick={() => cambiarVista('departamentos')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontWeight: vistaActual === 'departamentos' ? '700' : '400',
          color: vistaActual === 'departamentos' ? '#0d9488' : '#555',
          fontSize: 15, marginLeft: 16,
          borderBottom: vistaActual === 'departamentos' ? '2px solid #0d9488' : '2px solid transparent',
          paddingBottom: 4,
        }}>Departamentos</button>
        <button onClick={() => cambiarVista('empleados')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontWeight: vistaActual === 'empleados' ? '700' : '400',
          color: vistaActual === 'empleados' ? '#0d9488' : '#555',
          fontSize: 15, marginLeft: 16,
          borderBottom: vistaActual === 'empleados' ? '2px solid #0d9488' : '2px solid transparent',
          paddingBottom: 4,
        }}>Empleados</button>
      </div>
    </nav>
  );
}