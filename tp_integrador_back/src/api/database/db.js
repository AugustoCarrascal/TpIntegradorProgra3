/// importamos el modulo mysql2 en modo promesas para hacer peticiones asicronas a la base de datos
import mysql2 from "mysql2/promise";

// importamos la informacion de la conexion a la bbdd
import environments from "../config/environments.js";

// extraemos el objeto database de enviroments
const { database } = environments;

// creamos una conexion (un grupo / pool de conexiones) a la bbdd
const connection = mysql2.createPool({ // Corregido: connection en lugar de conecction
    host: database.host,
    port: database.port,
    database: database.name,
    user: database.user,
    password: database.password
});

export default connection;

/* ===========
pool de conexiones
================*/