import React, { useState } from 'react';
import './App.css'; 
// CAMBIO 1: Importar la imagen que acabas de guardar
import logoIsum from './logo.png'; 

function App() {
  const [formData, setFormData] = useState({
    cedula: '',
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    rol: ''
  });

  const [notificacion, setNotificacion] = useState({ texto: '', tipo: '' });
  const [estudiantesRegistrados, setEstudiantesRegistrados] = useState([]);

  const manejarCambio = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const manejarCambioCedula = (e) => {
    const { name, value } = e.target;
    const soloNumeros = value.replace(/[^0-9]/g, "");
    setFormData({ ...formData, [name]: soloNumeros });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setNotificacion({ texto: '', tipo: '' });

    try {
      const response = await fetch('http://localhost:8080/api/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const resultado = await response.json();

      if (response.ok) {
        setNotificacion({ texto: resultado.message, tipo: 'exito' });
        setEstudiantesRegistrados([...estudiantesRegistrados, formData]);
        setFormData({ cedula: '', nombre: '', apellido: '', email: '', password: '', rol: '' });
      } else {
        setNotificacion({ texto: resultado.error || 'Ocurrió un error', tipo: 'error' });
      }
    } catch (error) {
      setNotificacion({ texto: 'No se pudo conectar con el servidor', tipo: 'error' });
    }
  };

  return (
    <div className="contenedor-principal">
      
      {/* CAMBIO 2: Añadir la etiqueta img centrada y con un tamaño adecuado */}
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <img 
          src={logoIsum} 
          alt="Logo ISUM" 
          style={{ width: '180px', height: 'auto', maxHeight: '100px', objectFit: 'contain' }} 
        />
      </div>

      <h2 className="titulo">Registro de Usuarios ISUM</h2>
      
      {notificacion.texto && (
        <div style={{ 
          padding: '10px', marginBottom: '15px', borderRadius: '4px', textAlign: 'center',
          backgroundColor: notificacion.tipo === 'exito' ? '#d4edda' : '#f8d7da',
          color: notificacion.tipo === 'exito' ? '#155724' : '#721c24'
        }}>
          {notificacion.texto}
        </div>
      )}

      <form onSubmit={manejarEnvio} className="formulario">
        <input 
          type="text" 
          name="cedula" 
          placeholder="Cédula de Identidad / ID" 
          value={formData.cedula} 
          onChange={manejarCambioCedula} 
          required 
          pattern="[0-9]{5,8}"
          title="La cédula debe tener entre 5 y 8 números"
          maxLength="8" 
          className="input-estilo" 
        />
        
        <input 
          type="text" 
          name="nombre" 
          placeholder="Nombres" 
          value={formData.nombre} 
          onChange={manejarCambio} 
          required 
          pattern="[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+" 
          title="Solo se permiten letras y espacios" 
          className="input-estilo" 
        />
        
        <input 
          type="text" 
          name="apellido" 
          placeholder="Apellidos" 
          value={formData.apellido} 
          onChange={manejarCambio} 
          required 
          pattern="[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+" 
          title="Solo se permiten letras y espacios" 
          className="input-estilo" 
        />
        
        <input 
          type="email" 
          name="email" 
          placeholder="Correo Electrónico" 
          value={formData.email} 
          onChange={manejarCambio} 
          required 
          className="input-estilo" 
        />
        
        <input 
          type="password" 
          name="password" 
          placeholder="Contraseña" 
          value={formData.password} 
          onChange={manejarCambio} 
          required 
          className="input-estilo" 
        />
        
        <select 
          name="rol" 
          value={formData.rol} 
          onChange={manejarCambio} 
          required 
          className="input-estilo"
        >
          <option value="" disabled hidden>Selecciona tu tipo de usuario</option>
          <option value="Aspirante">Aspirante</option>
          <option value="Profesor">Profesor</option>
          <option value="Estudiante">Estudiante</option>
          <option value="Obrero">Obrero</option>
        </select>
        
        <button type="submit" className="boton-submit">
          Registrarme
        </button>
      </form>

      {estudiantesRegistrados.length > 0 && (
        <div style={{ marginTop: '30px', borderTop: '2px solid #eee', paddingTop: '20px' }}>
          <h3 className="titulo" style={{ fontSize: '18px' }}>Usuarios Recientes</h3>
          <ul style={{ listStyleType: 'none', padding: '0' }}>
            {estudiantesRegistrados.map((usuario, index) => (
              <li key={index} style={{ padding: '10px', borderBottom: '1px solid #ddd', fontSize: '14px' }}>
                <strong>{usuario.nombre} {usuario.apellido}</strong> <br/>
                <span style={{ color: '#666' }}>C.I: {usuario.cedula} | Rol: {usuario.rol}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;