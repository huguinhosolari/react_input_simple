import React , { useState } from 'react'
import './App.css'

function App() {
  const [nombre, setNombre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Hola " + nombre);
    console.log("Hola " + nombre);
     
  };

  const handleChange = (e) => {
    setNombre(e.target.value);
    console.log(nombre);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Formulario en React</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" value={nombre} onChange={handleChange} placeholder="Escribe tu nombre" />
        <button type="submit">Enviar</button>
      </form>
      <p>Valor ingresado por el usuario: {nombre}</p>
    </div>
  );
}

export default App
