// --- Importaciones ---
// Importamos la hoja de estilos para nuestro componente.
import './App.css'
// Importamos los 'hooks' de React que vamos a necesitar.
// useState: para manejar el estado interno del componente (datos del formulario, lista de órdenes, etc.).
// useEffect: para ejecutar efectos secundarios, como llamar a la API cuando el componente se carga por primera vez.
import { useState, useEffect  }  from 'react'
// Importamos Axios, una librería muy popular para hacer peticiones HTTP (llamar a nuestra API).
import Axios from "axios";

// --- Definición del Componente Principal ---
function App() {
  // --- Estados del Componente ---
  // Estados para cada uno de los campos del formulario.
  const[nombre,setNombre] = useState("");
  const[tipo,setTipo] = useState("");
  const[estado,setEstado] = useState("");
  const[prioridad,setPrioridad] = useState("");
  const[fecha,setFecha] = useState("");

  // Estado para controlar si estamos en modo "edición" o "creación".
  const[editar,setEditar] = useState(false);
  // Estado para guardar el ID de la orden que se está editando.
  const[id,setid] = useState(0);

  // Estado para almacenar la lista de órdenes que obtenemos de la API.
  const[ordenesList,setOrdenes] = useState([]);

  // --- Funciones para interactuar con la API (CRUD) ---
  // Función para AÑADIR (Crear) una nueva orden.
  const add = () => {
    Axios.post("http://localhost:3001/create", {
      nombre: nombre,
      tipo: tipo,
      estado: estado,
      prioridad: prioridad,
      fecha: fecha
    }).then(() => {
      // Después de crear, actualizamos la lista de órdenes y limpiamos el formulario.
      getordenes();
      limpiarCampos();
      alert("Orden registrada");
    });
  }

  // Función para ACTUALIZAR (Update) una orden existente.
  const updateOrden = () => {
    Axios.put("http://localhost:3001/update", {
      id: id,
      nombre: nombre,
      tipo: tipo,
      estado: estado,
      prioridad: prioridad,
      fecha: fecha
    }).then(() => {
      // Después de actualizar, refrescamos la lista y limpiamos el formulario.
      getordenes();
      limpiarCampos();
      alert("Orden actualizada");
    });
  }

  // Función para ELIMINAR (Delete) una orden.
  const deleteOrden = (id) => {
    Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      // Después de eliminar, simplemente actualizamos la lista.
      getordenes();
      alert(`Orden ${id} eliminada.`);
    });
  }

  // Función para OBTENER (Leer) todas las órdenes de la base de datos.
  const getordenes = ( )=>{
    Axios.get("http://localhost:3001/ordenes").then((response)=>{
      // Guardamos la respuesta de la API (la lista de órdenes) en nuestro estado.
      setOrdenes(response.data);
    });

  }

  // --- Hook de Efecto ---
  // Este useEffect se ejecuta UNA SOLA VEZ cuando el componente se monta por primera vez.
  // El array vacío `[]` como segundo argumento asegura que no se vuelva a ejecutar en cada renderizado.
  // Es el lugar perfecto para cargar los datos iniciales.
  useEffect(() => {
    getordenes();
  }, []);

   // --- Funciones Auxiliares de la Interfaz ---
   // Función para preparar el formulario para la edición.
   const editarOrden = (val)=>{
    // Activamos el modo edición.
    setEditar(true);

    // Llenamos los campos del formulario con los datos de la orden seleccionada (`val`).
    setNombre(val.nombre);
    setTipo(val.tipo);
    setEstado(val.estado);
    setPrioridad(val.prioridad);
    // Formateamos la fecha para que el input type="date" la acepte
    setFecha(val.fecha.split('T')[0]);
    setid(val.id);
  }

  // Función para limpiar todos los campos del formulario y resetear el modo edición.
  const limpiarCampos = () => {
    setEditar(false);
    setNombre("");
    setTipo("");
    setEstado("");
    setPrioridad("");
    setFecha("");
    setid(0);
  }


// --- Renderizado del Componente (lo que se ve en la pantalla) ---
  return (
    // Usamos un Fragmento (<>) para agrupar múltiples elementos sin añadir un nodo extra al DOM.
    <>
      {/* Contenedor del formulario para crear/editar órdenes */}
      <div className="datos">
        {/* El título cambia dependiendo de si estamos en modo edición o no */}
        <h1>{editar ? 'Editar Orden' : 'Crear una orden nueva'}</h1>
          {/* Cada 'label' contiene el título del campo y el input/select correspondiente */}
          <label >Nombre<input value={nombre} placeholder='Nombre' onChange={(event)=>{
            setNombre(event.target.value);}}type="text"  /></label>

          <label>Tipo
            {/* Usamos un <select> para dar opciones predefinidas */}
            {/* 'value={tipo}' conecta el valor del select con nuestro estado 'tipo' */}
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

          {/* Contenedor para los botones de acción del formulario */}
          <div className="acciones-formulario">
            {
              // Renderizado condicional:
              // Si 'editar' es true, mostramos los botones "Actualizar" y "Cancelar".
              editar?
              <div>
              <button className='actualizar' onClick={updateOrden}>Actualizar</button>
              <button className='cancelar' onClick={limpiarCampos}>cancelar</button></div>
              // Si 'editar' es false, mostramos solo el botón "Registrar".
              :<button className='registrar' onClick={add}>Registrar</button>
            }
          </div>
    </div>

            {/* Tabla para mostrar la lista de órdenes */}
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
                  // Usamos .map() para recorrer la lista de órdenes y crear una fila <tr> por cada una.
                  ordenesList.map((val) => (
                    // La 'key' es muy importante para que React identifique cada elemento de la lista de forma única.
                    <tr key={val.id}>
                      {/* Mostramos cada dato de la orden en su celda <td> correspondiente */}
                      <td>{val.id}</td>
                      <td>{val.nombre}</td>
                      <td>{val.tipo}</td>
                      <td>{val.estado}</td>
                      <td>{val.prioridad}</td>
                      <td>{val.fecha}</td>
                      {/* Celda para los botones de acciones de la fila */}
                      <td>
                        {/* Al hacer clic, llamamos a editarOrden con los datos de esta fila ('val') */}
                        <button onClick={() => editarOrden(val)} className='editar'>Editar</button>
                        {/* Al hacer clic, llamamos a deleteOrden con el ID de esta fila */}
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
