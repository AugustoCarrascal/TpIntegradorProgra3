/* =================
imports
====================*/

import express from "express";
import enviroments from "./src/api/config/enviroments.js"; // traigo la info de la variable de interno
import connection from "./database/db.js";
const app = express(); // crea una instancia de aplicacion de express con todos sus metodos

const PORT = enviroments.port; 

app.get("/", (req, res) =>{
    res.send("Hola Mundo desde un servidor en express.js");
})

//GET ALL products
app.get("/api/products", async (req, res)  => {
    const sql = "SELECT * FROM products";
    const [rows, tables] = await connection.query(sql);
    console.log(rows);
})

// GET product byt id
app.get("/api/products/:id", async (req, res) =>{
    const id = re.params.id;
    console.log(id);

    const sql = `SELECT * FROM products WHERE products.id = ${id}`;
    const [rows] = await conecction.query(sql);
    res.status(200).json({
        payload: rows
    })
})


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})