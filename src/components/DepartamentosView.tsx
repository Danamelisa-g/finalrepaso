import { useEffect, useState } from 'react';
import { supabase } from '../supabase/supabaseClient';
import type { Departamento } from '../types/types';

export default function DepartamentosView() {
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [nombre, setNombre] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [editando, setEditando] = useState<Departamento | null>(null);

  useEffect(() => { cargar(); }, []);

  async function cargar() {
    const { data } = await supabase.from('departamentos').select('*').order('nombre');
    if (data) setDepartamentos(data);
  }

  async function guardar() {
    if (!nombre.trim()) return alert('El nombre es requerido');
    if (editando) {
      await supabase.from('departamentos').update({ nombre, ubicacion }).eq('id', editando.id);
      setEditando(null);
    } else {
      await supabase.from('departamentos').insert({ nombre, ubicacion });
    }
    setNombre(''); setUbicacion('');
    cargar();
  }

  function iniciarEdicion(d: Departamento) {
    setEditando(d);
    setNombre(d.nombre);
    setUbicacion(d.ubicacion || '');
  }

  async function eliminar(id: string) {
    if (!confirm('¿Eliminar departamento?')) return;
    await supabase.from('departamentos').delete().eq('id', id);
    cargar();
  }

  const inputStyle = {
    border: '1px solid #ddd', borderRadius: 6, padding: '8px 12px',
    fontSize: 14, outline: 'none', flex: 1,
  };

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
      <h2 style={{ color: '#0d9488', marginTop: 0 }}>Gestión de Departamentos</h2>

      <div style={{ background: '#f9f9f9', borderRadius: 8, padding: '1rem', marginBottom: '1.5rem' }}>
        <p style={{ fontWeight: 600, marginTop: 0 }}>
          {editando ? 'Editar Departamento' : 'Añadir Nuevo Departamento'}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input style={inputStyle} placeholder="Nombre del Departamento"
            value={nombre} onChange={e => setNombre(e.target.value)} />
          <input style={inputStyle} placeholder="Ubicación (Ej: Piso 3)"
            value={ubicacion} onChange={e => setUbicacion(e.target.value)} />
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button onClick={guardar} style={{
            background: '#0d9488', color: '#fff', border: 'none',
            borderRadius: 6, padding: '8px 20px', cursor: 'pointer', fontWeight: 600
          }}>
            {editando ? 'Actualizar' : 'Añadir Departamento'}
          </button>
          {editando && (
            <button onClick={() => { setEditando(null); setNombre(''); setUbicacion(''); }}
              style={{ background: '#eee', border: 'none', borderRadius: 6, padding: '8px 16px', cursor: 'pointer' }}>
              Cancelar
            </button>
          )}
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left', color: '#888', fontSize: 12 }}>
            <th style={{ padding: '8px 12px' }}>NOMBRE</th>
            <th style={{ padding: '8px 12px' }}>UBICACIÓN</th>
            <th style={{ padding: '8px 12px', textAlign: 'right' }}>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {departamentos.map(d => (
            <tr key={d.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '10px 12px', fontWeight: 600 }}>{d.nombre}</td>
              <td style={{ padding: '10px 12px', color: '#888' }}>{d.ubicacion || '—'}</td>
              <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                <button onClick={() => iniciarEdicion(d)}
                  style={{ background: 'none', border: 'none', color: '#0d9488', cursor: 'pointer', fontWeight: 600 }}>
                  Editar
                </button>
                <button onClick={() => eliminar(d.id)}
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontWeight: 600, marginLeft: 8 }}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}