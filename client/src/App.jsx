import './App.css'
import { useState, useEffect  }  from 'react'
import Axios from "axios";


function App() {
  const[nombre,setNombre] = useState("");
  const[tipo,setTipo] = useState("");
  const[estado,setEstado] = useState("");
  const[prioridad,setPrioridad] = useState("");
  const[fecha,setFecha] = useState("");

  const[editar,setEditar] = useState(false);

  const[id,setid] = useState(0);


  const[ordenesList,setOrdenes] = useState([]);


  const add = () => {
    Axios.post("http://localhost:3001/create", {
      nombre: nombre,
      tipo: tipo,
      estado: estado,
      prioridad: prioridad,
      fecha: fecha
    }).then(() => {
      getordenes();
      limpiarCampos();
      alert("Orden registrada");
    });
  }

  const updateOrden = () => {
    Axios.put("http://localhost:3001/update", {
      id: id,
      nombre: nombre,
      tipo: tipo,
      estado: estado,
      prioridad: prioridad,
      fecha: fecha
    }).then(() => {
      getordenes();
      limpiarCampos();
      alert("Orden actualizada");
    });
  }

  const deleteOrden = (id) => {
    Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      getordenes();
      alert(`Orden ${id} eliminada.`);
    });
  }

  const getordenes = ( )=>{
    Axios.get("http://localhost:3001/ordenes").then((response)=>{
      setOrdenes(response.data);
    });

  }

  useEffect(() => {
    getordenes();
  }, []);

   const editarOrden = (val)=>{
    setEditar(true);

    setNombre(val.nombre);
    setTipo(val.tipo);
    setEstado(val.estado);
    setPrioridad(val.prioridad);
    // Formateamos la fecha para que el input type="date" la acepte
    setFecha(val.fecha.split('T')[0]);
    setid(val.id);
  }

  const limpiarCampos = () => {
    setEditar(false);
    setNombre("");
    setTipo("");
    setEstado("");
    setPrioridad("");
    setFecha("");
    setid(0);
  }


//
  return (
    <>
      <div className="datos">
        <h1>{editar ? 'Editar Orden' : 'Crear una orden nueva'}</h1>
          <label >Nombre<input value={nombre} placeholder='Nombre' onChange={(event)=>{
            setNombre(event.target.value);}}type="text"  /></label>

          <label>Tipo
            <select value={tipo} onChange={(event)=>{ setTipo(event.target.value);}}>
              <option value="">Seleccione un tipo</option>
              <option value="Mantenimiento">Mantenimiento</option>
              <option value="Construcción">Construcción</option>
              <option value="Reparación">Reparación</option>
              <option value="Diseño de red">Diseño de red</option>
            </select>
          </label>

          <label>Estado
            <select value={estado} onChange={(event)=>{ setEstado(event.target.value);}}>
              <option value="">Seleccione un estado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En Progreso">En Progreso</option>
              <option value="Completado">Completado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </label>

          <label>Prioridad
            <select value={prioridad} onChange={(event)=>{ setPrioridad(event.target.value);}}>
              <option value="">Seleccione una prioridad</option>
              <option value="Alta">Alta</option>
              <option value="Media">Media</option>
              <option value="Baja">Baja</option>
            </select>
          </label>

          <label>Fecha<input value={fecha} placeholder='Fecha' onChange={(event)=>{
            setFecha(event.target.value);}} type="date"  /></label>

          <div className="acciones-formulario">
            {
              editar?
              <div>
              
              <button className='actualizar' onClick={updateOrden}>Actualizar</button>
              <button className='cancelar' onClick={limpiarCampos}>cancelar</button></div>
              :<button className='registrar' onClick={add}>Registrar</button>
            
            }
            
          </div>
    </div>

            <table className="tabla">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Nombre</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Prioridad</th>
                  <th scope="col">Fecha</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {
                  ordenesList.map((val) => (
                    <tr key={val.id}>
                      <td>{val.id}</td>
                      <td>{val.nombre}</td>
                      <td>{val.tipo}</td>
                      <td>{val.estado}</td>
                      <td>{val.prioridad}</td>
                      <td>{val.fecha}</td>
                      <td>
                        <button onClick={() => editarOrden(val)} className='editar'>Editar</button>
                        <button onClick={() => deleteOrden(val.id)} className='eliminar'>Eliminar</button>
                      </td>
                      
                    </tr>
                  ))
                }
              </tbody>
            </table>
            

          

    </> 
  )
}

export default App
