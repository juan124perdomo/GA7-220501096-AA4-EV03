import './App.css'
import { useState  }  from 'react'

function App() {
  const[nombre,setNombre] = useState("");
  const[tipo,setTipo] = useState("");
  const[estado,setEstado] = useState("");
  const[prioridad,setPrioridad] = useState("");
   const[fecga,setFecha] = useState("");
 
  return (
    <>
      <div className="datos ">
          <label >Nombre<input  onChange={(event)=>{
            setNombre(event.target.value);
          }}
          type="text"  /></label>

          <label>Tipo<input onChange={(event)=>{
            setTipo(event.target.value);
          }}
          
          type="text"  /></label>

          <label>Estado<input onChange={(event)=>{
            setEstado(event.target.value);
          }} type="text"  /></label>
          <label>Prioridad<input onChange={(event)=>{
            setPrioridad(event.target.value);
          }} type="text"  /></label>
          <label>Fecha<input onChange={(event)=>{
            setFecha(event.target.value);
          }} type="date"  /></label>
          <button type='submit'>Enviar</button>
      </div>
    
    </> 
  )
}

export default App
