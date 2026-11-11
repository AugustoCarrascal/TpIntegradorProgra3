/* =================
imports
====================*/

import express from "express";
import enviroments from "./src/api/config/enviroments.js"; // traigo la info de la variable de interno
import connection from "./database/db.js";
import cors from "cors"; // importamos el middleware cors

/*====================
CONFIG
=====================*/
const app = express(); // crea una instancia de aplicacion de express con todos sus metodos
const PORT = enviroments.port; 

/*===========
Middlewares
============*/
app.use(cors()); // 2. Lo ejecutas antes de tus rutas
app.use(express.json());


// Logger para analizar las solicitudes por la consola
app.use((req, res, next) => {
    // Si aquí le pones "fecha", abajo debes usar "fecha"
    const fecha = new Date(); 
    
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    
    next(); 
});

/*===========
ENDPOINTS
============*/

app.get("/", (req, res) =>{
    res.send("Hola Mundo desde un servidor en express.js");
})

//GET ALL products
// Asegúrate de que diga "/api/products" y NO "/api/productos"
app.get("/api/products", async (req, res) => {
    try {
        const sql = "SELECT * FROM products";
        const [rows, tables] = await connection.query(sql);
    
        res.status(200).json({
            payload: rows
        }); 
        
    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
});

// GET product byt id
app.get("/api/products/:id", async (req, res) =>{
    const id = re.params.id;
    console.log(id);

    const sql = `SELECT * FROM products WHERE products.id = ${id}`;
    const [rows] = await conecction.query(sql);
    console.log(rows);
    res.status(200).json({
        payload: rows[0]
    });
})

//POST product
app.post("/api/products", async (req, res) => {

    const { category, image, name, price } = req.body;

    const sql = "INSERT INTO products (name,image,category,price) VALUES(?, ? , ?, ?)";

    await connection.query(sql, [name , image, category , price]);

    res.status(201).json({
        message: "Producto creado con exito"
    });


})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})