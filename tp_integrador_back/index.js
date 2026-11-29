/*===============
    Imports
===============*/
import express from "express"; // Importamos el framework Express
import session from "express-session";
import environments from "./src/api/config/environments.js"; // Traigo la info de la variables de entorno
import cors from "cors"; // Importamos el middleware CORS
import { loggerUrl, requireRole } from "./src/api/middlewares/middlewares.js";
import { authRoutes, exportRoutes, productRoutes, saleRoutes, userRoutes, viewRoutes } from "./src/api/routes/index.js";
import { join, __dirname } from "./src/api/utils/index.js";

/*===============
    Config
===============*/
const app = express(); // Crea una instancia de aplicacion de Express con todos sus metodos
const PORT = environments.port;
if (!environments.sessionSecret) {
    throw new Error("Configura SESSION_SECRET en tp_integrador_back/.env para iniciar el servidor.");
}

app.set("view engine", "ejs");  // Configuramos EJS como motor de plantillas
app.set("views", join(__dirname, "src/views")); // Apunto a la ruta desde la que se van a servir las vistas .ejs



/*=================
    Middlewares
=================*/
app.use(cors()); // Middleware CORS basico para permitir todas las solicitudes

app.use(express.json()); // Middleware para parsear el JSON recibido en el cuerpo de las solicitudes POST y PUT
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: environments.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: environments.isProduction,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(loggerUrl); // Middleware logger para analizar las solicitudes por la consola

app.use(express.static(join(__dirname, "src/public"))); // Middleware para servir archivos estaticos
app.use("/img", express.static(join(__dirname, "../tp_integrador_vistas/img")));
app.use("/cliente-css", express.static(join(__dirname, "../tp_integrador_vistas/css")));
app.use("/cliente-img", express.static(join(__dirname, "../tp_integrador_vistas/img")));



/*===============
    Rutas
===============*/
app.get("/", (req, res) => res.redirect("/cliente/bienvenida.html"));
app.use("/", authRoutes);

// Rutas producto
// El index.js redirige todas las peticiones de /api/products al archivo de product.routes.js
app.use("/api/products", productRoutes); 
app.use("/api/sales", saleRoutes);
app.use("/api/users", userRoutes);
app.use("/api/export", requireRole("admin"), exportRoutes);

app.use("/cliente", express.static(join(__dirname, "../tp_integrador_vistas")));

app.get("/cliente/catalogo", (req, res) => {
    res.sendFile(join(__dirname, "../tp_integrador_vistas/index.html"));
});

app.use("/dashboard", viewRoutes);



app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
});