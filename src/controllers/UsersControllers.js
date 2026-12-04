import { compararPassword, passwordEncrip } from "../helpers/Encrypt.js";
import { usuariosModel } from "../models/usersModel.js";

export const crearUsuario = async (req, resp) => {
    try {
        const { name, email, password } = req.body;

        const existeEmail = await usuariosModel.loginUsers(email);

        if (existeEmail) {
            return resp.status(400).json({
                ok: false,
                msg: "Usuario ya se encuentra registrado",
            });
        }
        const hash = passwordEncrip(password);

        const nuevoUsuario = await usuariosModel.createUsers(name, email, hash);
        resp.status(200).json({
            ok: true,
            mensaje: "Usuario creado correctamente",
            nuevoUsuario,
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

export const loginUsuario = async (req, resp) => {
    try {
        const { email, password } = req.body;

        const usuarioEncontrado = await usuariosModel.loginUsers(email);

        if (!usuarioEncontrado) {
            return resp.status(400).json({
                ok: false,
                msg: "Credenciales incorrectas",
            });
        }

        const validarPassword = compararPassword(
            password,
            usuarioEncontrado.password,
        );

        if (!validarPassword) {
            return resp.status(400).json({
                ok: false,
                msg: "Credenciales incorrectas",
            });
        }

        resp.status(201).json({
            ok: true,
            mensaje: "Login correcto",
            usuarioEncontrado,
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};
