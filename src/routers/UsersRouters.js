import express from "express";
import { check, param } from "express-validator";
import { crearUsuario, loginUsuario } from "../controllers/UsersControllers.js";
import { validateInputs } from "../middelwares/middlewares.js";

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

// profile

export default rutasAutenticacion;
