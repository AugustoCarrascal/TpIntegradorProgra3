/*========================
    Rutas autenticacion
========================*/
import { Router } from "express";
import {
    loginAdmin, loginCliente, logoutAdmin, logoutCliente,
    vistaAcceso, vistaLogin, vistaLoginCliente
} from "../controllers/auth.controllers.js";;
const router = Router();

// Vista login
router.get("/login", vistaLogin);
router.get("/", vistaAcceso);
router.get("/cliente/login", vistaLoginCliente);
router.post("/cliente/login", loginCliente);
router.post("/cliente/logout", logoutCliente);

// Funcionalidad login para usuarios admin
router.post("/login", loginAdmin)

// Funcionalidad logout
router.post("/logout", logoutAdmin);


export default router;