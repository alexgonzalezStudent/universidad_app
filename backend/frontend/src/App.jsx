import React, { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    cedula: '',
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    carrera: ''
  });

  const [notificacion, setNotificacion] = useState({ texto: '', tipo: '' });

  const manejarCambio = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setNotificacion({ texto: '', tipo: '' });

    try {
      const response = await fetch('http://localhost:8080/api/registro', { // <--- Cambiado a 8080 {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const resultado = await response.json();

      if (response.ok) {
        setNotificacion({ texto: resultado.message, tipo: 'exito' });
        // Limpiar el formulario
        setFormData({ cedula: '', nombre: '', apellido: '', email: '', password: '', carrera: '' });
      } else {
        setNotificacion({ texto: resultado.error || 'Ocurrió un error', tipo: 'error' });
      }
    } catch (error) {
      setNotificacion({ texto: 'No se pudo conectar con el servidor', tipo: 'error' });
    }
  };

  return (
    <div style={{ maxWidth: '450px', margin: '50px auto', padding: '20px', fontFamily: 'sans-serif', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Registro de Usuarios ISUM</h2>
      
      {notificacion.texto && (
        <div style={{ 
          padding: '10px', 
          marginBottom: '15px', 
          borderRadius: '4px', 
          backgroundColor: notificacion.tipo === 'exito' ? '#d4edda' : '#f8d7da',
          color: notificacion.tipo === 'exito' ? '#155724' : '#721c24',
          textAlign: 'center'
        }}>
          {notificacion.texto}
        </div>
      )}

      <form onSubmit={manejarEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="text" name="cedula" placeholder="Cédula de Identidad / ID" value={formData.cedula} onChange={manejarCambio} required style={inputStyle} />
        <input type="text" name="nombre" placeholder="Nombres" value={formData.nombre} onChange={manejarCambio} required style={inputStyle} />
        <input type="text" name="apellido" placeholder="Apellidos" value={formData.apellido} onChange={manejarCambio} required style={inputStyle} />
        <input type="email" name="email" placeholder="Correo Electrónico Institucional" value={formData.email} onChange={manejarCambio} required style={inputStyle} />
        <input type="password" name="password" placeholder="Contraseña" value={formData.password} onChange={manejarCambio} required style={inputStyle} />
        <input type="text" name="carrera" placeholder="Carrera (ej. Informática)" value={formData.carrera} onChange={manejarCambio} required style={inputStyle} />
        
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Registrar Estudiante
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  fontSize: '14px',
  borderRadius: '4px',
  border: '1px solid #ccc'
};

export default App;