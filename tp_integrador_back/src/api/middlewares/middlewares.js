/*=================
    Middlewares
=================*/



// Middleware logger para analizar las solicitudes por la consola
const loggerUrl = (req, res, next) => {
    const fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    next(); // Pasa al siguiente middleware (si lo hay) o a la respuesta
}



// Middleware (de ruta) para filtrar ids no validos
const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "El id debe ser un numero entero positivo"
        });
    }

    req.id = id;
    next(); // Damos paso al siguiente middleware o a la response
}



// Middleware (de ruta) para validar la informacion de los formularios
const validateProduct = (req, res, next) => {

    const categoriasValidas = ["indumentaria", "equipamiento"];
    const errores = [];

    const {name, image, price, category} = req.body;

    // Verificamos que mandamos todos los campos
    if (!name || !image || !price || !category) {
        errores.push("Faltan campos requeridos");
    }

    // Verificamos el campo nombre
    if (typeof name !== "string" || name.trim().length < 2) {
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    // Verificamos el campo precio
    if (typeof price !== "number" || price <= 0) {
        errores.push("El precio debe ser un numero mayor a 0");
    }

    // No validaremos image porque luego usaremos Multer

    // Verificaremos el campo category
    if(!categoriasValidas.includes(category)) {
        errores.push("Categoria invalida");
    }

    // Si hay algun error en la lista, directamente devolvemos un 400
    if (errores.length > 0) {
        return res.status(400).json({
            message: "Datos invalidos",
            listaErrores: errores
        });
    }

    next(); // Damos paso al siguiente middleware o a la response
}

// Middleware (de ruta) para validar los parametros de paginacion: ?page=1&limit=6&active=1&category=indumentaria
const validatePagination = (req, res, next) => {
    const categorias = ["indumentaria", "equipamiento"];
    const errores = [];

    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 6);
    const category = req.query.category;

    if (!Number.isInteger(page) || page < 1) {
        errores.push("page debe ser un numero entero mayor o igual a 1");
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
        errores.push("limit debe ser un numero entero entre 1 y 50");
    }

    if (category !== undefined && !categorias.includes(category)) {
        errores.push("Categoria invalida");
    }

    if (errores.length > 0) {
        return res.status(400).json({
            message: "Parametros invalidos",
            listaErrores: errores
        });
    }

    // En Express 5 req.query es de solo lectura, por eso guardamos los valores en otra propiedad
    req.pagination = {
        page,
        limit,
        offset: (page - 1) * limit,
        onlyActive: req.query.active === "1",
        category: category ?? null
    };

    next();
}

// Middleware de proteccion de rutas
const requireLogin = (req, res, next) => {

    // Chequeamos si existe una sesion creada, sino redirigimos a login
    if (!req.session.user) {
        return res.redirect("/login");
    }

    // Damos paso al siguiente middleware o a la response
    next();
}

const requireRole = (...allowedRoles) => (req, res, next) => {
    if (!req.session.user) {
        return req.originalUrl.startsWith("/api/")
            ? res.status(401).json({ message: "Debes iniciar sesion." })
            : res.redirect("/");
    }

    if (!allowedRoles.includes(req.session.user.role)) {
        return req.originalUrl.startsWith("/api/")
            ? res.status(403).json({ message: "No tienes permiso para esta accion." })
            : res.status(403).send("No tienes permiso para acceder a esta pagina.");
    }

    next();
};

export {
    loggerUrl,
    validateId,
    validateProduct,
    validatePagination,
    requireLogin,
    requireRole
}