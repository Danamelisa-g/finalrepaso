import { useState } from 'react';
import Navbar from './components/Navbar';
import EmpleadosView from './components/empleadosView';
import DepartamentosView from './components/DepartamentosView';

type Vista = 'empleados' | 'departamentos';

export default function App() {
  const [vista, setVista] = useState<Vista>('empleados');

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Navbar vistaActual={vista} cambiarVista={setVista} />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
        {vista === 'empleados' ? <EmpleadosView /> : <DepartamentosView />}
      </main>
    </div>
  );
}