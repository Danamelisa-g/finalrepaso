import { useEffect, useState } from 'react';
import { supabase } from '../supabase/supabaseClient';
import type { Departamento, Empleado } from '../types/types';

export default function EmpleadosView() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [nombre, setNombre] = useState('');
  const [puesto, setPuesto] = useState('');
  const [salario, setSalario] = useState('');
  const [deptId, setDeptId] = useState('');
  const [editando, setEditando] = useState<Empleado | null>(null);

  useEffect(() => { cargar(); }, []);

  async function cargar() {
    const { data: emps } = await supabase
      .from('empleados')
      .select('*, departamentos(nombre)')
      .order('nombre');
    const { data: depts } = await supabase
      .from('departamentos')
      .select('*')
      .order('nombre');
    if (emps) setEmpleados(emps);
    if (depts) setDepartamentos(depts);
  }

  async function guardar() {
    if (!nombre.trim() || !puesto.trim() || !salario)
      return alert('Nombre, puesto y salario son requeridos');

    const datos = {
      nombre,
      puesto,
      salario: Number(salario),
      departamento_id: deptId || null
    };

    if (editando) {
      await supabase.from('empleados').update(datos).eq('id', editando.id);
      setEditando(null);
    } else {
      await supabase.from('empleados').insert(datos);
    }
    setNombre(''); setPuesto(''); setSalario(''); setDeptId('');
    cargar();
  }

  function iniciarEdicion(e: Empleado) {
    setEditando(e);
    setNombre(e.nombre);
    setPuesto(e.puesto);
    setSalario(String(e.salario));
    setDeptId(e.departamento_id || '');
  }

  async function eliminar(id: string) {
    if (!confirm('¿Eliminar empleado?')) return;
    await supabase.from('empleados').delete().eq('id', id);
    cargar();
  }

  const inputStyle = {
    border: '1px solid #ddd', borderRadius: 6, padding: '8px 12px',
    fontSize: 14, outline: 'none', flex: 1, minWidth: 130,
  };

  return (
    <div style={{ background: '#fff', borderRadius: 12, padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
      <h2 style={{ color: '#0d9488', marginTop: 0 }}>Gestión de Empleados</h2>

      <div style={{ background: '#f9f9f9', borderRadius: 8, padding: '1rem', marginBottom: '1.5rem' }}>
        <p style={{ fontWeight: 600, marginTop: 0 }}>
          {editando ? 'Editar Empleado' : 'Añadir Nuevo Empleado'}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input style={inputStyle} placeholder="Nombre"
            value={nombre} onChange={e => setNombre(e.target.value)} />
          <input style={inputStyle} placeholder="Puesto (Ej: Desarrollador)"
            value={puesto} onChange={e => setPuesto(e.target.value)} />
          <input style={inputStyle} type="number" placeholder="Salario"
            value={salario} onChange={e => setSalario(e.target.value)} />
          <select style={{ ...inputStyle, flex: 'none', width: 200 }}
            value={deptId} onChange={e => setDeptId(e.target.value)}>
            <option value="">Seleccionar Departamento</option>
            {departamentos.map(d => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button onClick={guardar} style={{
            background: '#0d9488', color: '#fff', border: 'none',
            borderRadius: 6, padding: '8px 20px', cursor: 'pointer', fontWeight: 600
          }}>
            {editando ? 'Actualizar' : 'Añadir Empleado'}
          </button>
          {editando && (
            <button onClick={() => { setEditando(null); setNombre(''); setPuesto(''); setSalario(''); setDeptId(''); }}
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
            <th style={{ padding: '8px 12px' }}>PUESTO</th>
            <th style={{ padding: '8px 12px' }}>DEPARTAMENTO</th>
            <th style={{ padding: '8px 12px' }}>SALARIO</th>
            <th style={{ padding: '8px 12px', textAlign: 'right' }}>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map(e => (
            <tr key={e.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '10px 12px', fontWeight: 600 }}>{e.nombre}</td>
              <td style={{ padding: '10px 12px' }}>{e.puesto}</td>
              <td style={{ padding: '10px 12px', color: '#888' }}>{e.departamentos?.nombre || '—'}</td>
              <td style={{ padding: '10px 12px' }}>${Number(e.salario).toLocaleString('es-CO')}</td>
              <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                <button onClick={() => iniciarEdicion(e)}
                  style={{ background: 'none', border: 'none', color: '#0d9488', cursor: 'pointer', fontWeight: 600 }}>
                  Editar
                </button>
                <button onClick={() => eliminar(e.id)}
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