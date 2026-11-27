/*========================
    Rutas autenticacion
========================*/
import { Router } from "express";
import {
    loginAdmin,
    loginCliente,
    logoutAdmin,
    logoutCliente,
    vistaAcceso,
    vistaLogin,
    vistaLoginCliente
} from "../controllers/auth.controllers.js";
const router = Router();

router.get("/", vistaAcceso);
router.get("/login", vistaLogin);
router.post("/login", loginAdmin);
router.get("/cliente/login", vistaLoginCliente);
router.post("/cliente/login", loginCliente);
router.post("/logout", logoutAdmin);
router.post("/cliente/logout", logoutCliente);


export default router;