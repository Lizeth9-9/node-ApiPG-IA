import express from "express";
import { check, param } from "express-validator";
import { crearUsuario, loginUsuario, obtenerPerfil, validarToken } from "../controllers/UsersControllers.js";
import { validateInputs } from "../middelwares/validacionInputs.js";
import { validacionjwt } from "../middelwares/validacionjwt.js";
import { validarRol } from "../middelwares/validarRol.js";


const rutasAutenticacion = express.Router();

//rutas de autenticaccion

//login

rutasAutenticacion.post(
    "/login",
    [
        check("email", "El email no es valido").isEmail(),
        check(
            "password",
            "La contraseña debe contener entre 6 y 10 caractereres",
        ).isLength({ min: 6, max: 10 }),
        validateInputs,
    ],
    loginUsuario,
);

//registro
rutasAutenticacion.post(
    "/new",
    [
        check("name", "nombre es obligatorio").trim().not().isEmpty(),
        check("email", "El email no es valido").isEmail(),
        check(
            "password",
            "La contraseña debe contener entre 6 y 10 caractereres",
        ).isLength({ min: 6, max: 10 }),
        validateInputs,
    ],
    crearUsuario,
);

//renovavion de token
rutasAutenticacion.get("/renew", validacionjwt, validarToken);

// // Profile privada con validacionjwt)
rutasAutenticacion.get("/profile", [validacionjwt, validarRol("admin", "user")],
     obtenerPerfil,);
// // profile

export default rutasAutenticacion;
