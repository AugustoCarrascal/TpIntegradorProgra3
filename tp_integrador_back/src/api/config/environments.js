// en este archivo haremos toda la logica para leeer la info sensible del env (variables de enotrno) y exportarlas a otros modulos
import dotenv from "dotenv";

//cargo las variables de entorno en node.js (ya que puedo acceder a ellas)
dotenv.config();

//exporto estos valores a los modulos donde los necesite

export default {
    port: process.env.PORT,
    database:{
        host: process.env.DB_HOST,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD
    }
}

