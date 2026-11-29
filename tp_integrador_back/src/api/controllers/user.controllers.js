import bcrypt from "bcrypt";
import UserModels from "../models/user.models.js";

export const registerUser = async (req, res,role) => {
    const { name, email, password } = req.body ?? {};

    if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof password !== "string" ||
        password.length < 8
    ) {
        return res.status(400).json({
            message: "Ingresa un nombre valido, un email valido y una contrasena de al menos 8 caracteres."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
        const [existingUsers] = await UserModels.selectUserByEmail(normalizedEmail);
        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: "Ya existe una cuenta con ese email."
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        await UserModels.insertUser(name.trim(), normalizedEmail, passwordHash, role);

        return res.status(201).json({
            message: "Cuenta de cliente creada correctamente."
        });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "Ya existe una cuenta con ese email."
            });
        }

        console.error("Error creando la cuenta de cliente:", error);
        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
};
export const createClientUser = (req, res) => registerUser(req, res, "cliente");
export const createAdminUser = (req, res) => registerUser(req, res, "admin");
export const getCurrentClient = (req, res) => {
    const userName = req.session.user?.role === "cliente"
        ? req.session.user.name
        : null;

    res.json({ userName });
};