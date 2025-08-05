// --- Importación de Módulos Necesarios ---
// Express es el framework que nos ayuda a construir el servidor y manejar las rutas de la API de forma sencilla.
const express = require("express");
// Creamos una instancia de la aplicación Express. 'app' será nuestro servidor.
const app = express();
// Este es el "driver" o conector para poder hablar con nuestra base de datos MySQL.
const mysql = require("mysql2");
// CORS (Cross-Origin Resource Sharing) es un middleware de seguridad que permite que nuestro frontend (React en el puerto 5173)
// pueda hacer peticiones a nuestro backend (este servidor en el puerto 3001) sin que el navegador las bloquee.
const cors = require("cors");

// --- Configuración de Middlewares ---
// Le decimos a nuestra app que use el middleware de CORS para permitir las peticiones desde el frontend.
app.use(cors());
// Este middleware es clave: permite que Express entienda los datos que vienen en formato JSON en el cuerpo de las peticiones (req.body).
app.use(express.json());

// --- Conexión a la Base de Datos ---
// Aquí configuramos los datos para conectarnos a nuestra base de datos MySQL.
const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"1234",
    database:"ordenes_db"
});

// --- Definición de las Rutas de la API (Endpoints) ---

// Endpoint para CREAR una nueva orden
// Se activa cuando el frontend hace una petición POST a http://localhost:3001/create
app.post("/create", (req, res) => {
    // Extraemos los datos de la nueva orden que vienen en el cuerpo de la petición.
    const { nombre, tipo, estado, prioridad, fecha } = req.body;

    // Ejecutamos la consulta SQL para insertar los datos en la tabla 'ordenes'.
    // Usamos '?' para prevenir inyecciones SQL. Los valores se pasan en el segundo argumento del array.
    db.query("INSERT INTO ordenes(nombre,tipo,estado,prioridad,fecha) VALUES(?,?,?,?,?)", [nombre, tipo, estado, prioridad, fecha],
        (err, result) => {
            // Si ocurre un error durante la consulta...
            if (err) {
                // Lo mostramos en la consola del servidor para poder depurar.
                console.log("Error al insertar en la base de datos:", err);
                // Y enviamos una respuesta de error 500 (Error Interno del Servidor) al frontend.
                res.status(500).send("Error en el servidor");
            } else {
                // Si todo sale bien, enviamos una respuesta de éxito al frontend.
                res.send("Orden registrada con éxito!!");
            }
        }
    );
});

// Endpoint para OBTENER (Leer) todas las órdenes
// Se activa cuando el frontend hace una petición GET a http://localhost:3001/ordenes
app.get("/ordenes", (req, res) => {
    // Ejecutamos una consulta SQL para seleccionar todos los registros de la tabla 'ordenes'.
    db.query("SELECT * FROM ordenes",
        (err, result) => {
            // Manejo de errores, igual que antes.
            if (err) {
                console.log("Error al hacer el select en la base de datos:", err);
                res.status(500).send("Error en el servidor");
            } else {
                // Si la consulta es exitosa, enviamos el 'result' (que es un array con todas las órdenes) al frontend.
                res.send(result);
            }
        }
    );
});

// Endpoint para ACTUALIZAR una orden existente
// Se activa cuando el frontend hace una petición PUT a http://localhost:3001/update
app.put("/update", (req, res) => {
    // Extraemos todos los datos de la orden, incluyendo el 'id' para saber cuál actualizar.
    const { id, nombre, tipo, estado, prioridad, fecha } = req.body;

    // Ejecutamos la consulta SQL para actualizar. El 'WHERE id=?' es crucial para modificar solo el registro correcto.
    db.query("UPDATE ordenes SET nombre=?,tipo=?,estado=?,prioridad=?,fecha=? WHERE id=?", [nombre, tipo, estado, prioridad, fecha, id],
        (err, result) => {
            if (err) {
                console.log("Error al actualizar en la base de datos:", err);
                res.status(500).send("Error en el servidor");
            } else {
                res.send("Orden actualizada con éxito!");
            }
        }
    );
});

// Endpoint para ELIMINAR una orden
// Se activa con una petición DELETE a una URL como http://localhost:3001/delete/5 (para borrar la orden con id 5)
app.delete("/delete/:id", (req, res) => {
    // Extraemos el 'id' que viene como parámetro en la URL.
    const { id } = req.params;

    // Ejecutamos la consulta SQL para borrar el registro que coincida con el 'id'.
    db.query("DELETE FROM ordenes WHERE id=?", [id],
        (err, result) => {
            if (err) {
                console.log("Error al eliminar en la base de datos:", err);
                res.status(500).send("Error en el servidor");
            } else {
                res.send("Orden eliminada con éxito!");
            }
        }
    );
});

// --- Iniciar el Servidor ---
// Le decimos a nuestra aplicación que empiece a escuchar peticiones en el puerto 3001.
// El mensaje en la consola nos confirma que el servidor se ha iniciado correctamente.
app.listen(3001,()=>{
    console.log("activado en el puerto 3001");
});