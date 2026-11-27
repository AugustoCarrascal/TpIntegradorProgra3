import bcrypt from "bcrypt";
import UserModels from "../models/user.models.js";

const renderLogin = (res, role, error = "", status = 200) => {
    const isClient = role === "cliente";
    return res.status(status).render("login", {
        title: isClient ? "Acceso de cliente" : "Acceso de administrador",
        about: isClient ? "Iniciar sesion como cliente" : "Iniciar sesion como administrador",
        action: isClient ? "/cliente/login" : "/login",
        role,
        mode: "login",
        error
    });
};

const establishSession = (req, user) => new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
        if (error) return reject(error);

        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        req.session.save((saveError) => saveError ? reject(saveError) : resolve());
    });
});

const login = async (req, res, role) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return renderLogin(res, role, "Ingresa tu email y contrasena.", 400);
    }

    try {
        const [rows] = await UserModels.selectUserByEmail(email.trim().toLowerCase());
        const user = rows[0];
        const validPassword = user && user.role === role
            ? await bcrypt.compare(password, user.password_hash)
            : false;

        if (!validPassword) {
            return renderLogin(res, role, "Email o contrasena incorrectos.", 401);
        }

        await establishSession(req, user);
        return res.redirect(role === "cliente" ? "/cliente/catalogo" : "/dashboard/principal");
    } catch (error) {
        console.error("Error iniciando sesion:", error);
        return renderLogin(res, role, "No se pudo iniciar sesion. Intenta nuevamente.", 500);
    }
};

export const vistaAcceso = (req, res) => {
    res.render("login", {
        title: "Ingresar",
        about: "Elegir tipo de usuario",
        mode: "select"
    });
};

export const vistaLogin = (req, res) => renderLogin(res, "admin");
export const vistaLoginCliente = (req, res) => renderLogin(res, "cliente");
export const loginAdmin = (req, res) => login(req, res, "admin");
export const loginCliente = (req, res) => login(req, res, "cliente");

const logout = (req, res, redirect) => {
    req.session.destroy((error) => {
        if (error) {
            console.error("Error cerrando sesion:", error);
            return res.status(500).send("No se pudo cerrar la sesion.");
        }

        res.clearCookie("connect.sid");
        return res.redirect(redirect);
    });
};

export const logoutAdmin = (req, res) => logout(req, res, "/login");
export const logoutCliente = (req, res) => logout(req, res, "/cliente/login");
