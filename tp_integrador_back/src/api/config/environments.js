// en este archivo haremos toda la logica para leeer la info sensible del env (variables de enotrno) y exportarlas a otros modulos
import dotenv from "dotenv";

//cargo las variables de entorno en node.js (ya que puedo acceder a ellas)
dotenv.config();

//exporto estos valores a los modulos donde los necesite

export default {
    port: process.env.PORT || 3001,
    sessionSecret: process.env.SESSION_SECRET,
    isProduction: process.env.NODE_ENV === "production",
    database:{
        host: process.env.DB_HOST || "localhost",
        name: process.env.DB_NAME || "autoservicio_deportivo",
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || ""
    }
}

