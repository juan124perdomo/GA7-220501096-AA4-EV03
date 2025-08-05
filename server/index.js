const express = require("express");
const app = express();
const mysql = require("mysql2");
const cors = require("cors");


app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"1234",
    database:"ordenes_db"
});
app.post("/create", (req, res) => {
    const { nombre, tipo, estado, prioridad, fecha } = req.body;

    db.query("INSERT INTO ordenes(nombre,tipo,estado,prioridad,fecha) VALUES(?,?,?,?,?)", [nombre, tipo, estado, prioridad, fecha],
        (err, result) => {
            if (err) {
                console.log("Error al insertar en la base de datos:", err);
                res.status(500).send("Error en el servidor");
            } else {
                res.send("Orden registrada con éxito!!");
            }
        }
    );
});


app.get("/ordenes", (req, res) => {
    db.query("SELECT * FROM ordenes",
        (err, result) => {
            if (err) {
                console.log("Error al hacer el select en la base de datos:", err);
                res.status(500).send("Error en el servidor");
            } else {
                res.send(result);
            }
        }
    );
});



app.put("/update", (req, res) => {
    const { id, nombre, tipo, estado, prioridad, fecha } = req.body;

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

app.delete("/delete/:id", (req, res) => {
    const { id } = req.params;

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

app.listen(3001,()=>{
    console.log("activado en el puerto 3001");
});