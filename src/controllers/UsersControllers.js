import { generarjwt } from "../helpers/crearjwt.js";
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

        const validarPassword = await compararPassword(
            password,
            usuarioEncontrado.password,
        );

        if (!validarPassword) {
            return resp.status(400).json({
                ok: false,
                msg: "Credenciales incorrectas",
            });
        }
        const user = {
            name: usuarioEncontrado.name,
            email: usuarioEncontrado.email,
            uid: usuarioEncontrado._id,
            role: usuarioEncontrado.role,
        };

        const token = generarjwt(user.uid, user.role, user.role);

        resp.cookie("token", token, {
            httpOnly: true, // Evita JS del navegadorlea-protección XSS
            secure: process.env.NODE_ENV === "production", // Solo HTTPS en producción
            sameSite: "strict", // controla cuándo se envían en peticiones entre distintos sitios y filtraciones de datos.
            maxAge: 60 * 60 * 1000, // 1 hora en milisegundos = expired
        });

        return resp.status(200).json({
            ok: true,
            msg: "login correcto",
            user,
            token: token,
        });
    } catch (error) {
        console.log(error);
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

export const validarToken = async (req, resp) => {
    try {
        const { uid, name, role } = req.user;
        const token = generarjwt(uid, name, role);

        resp.status(200).json({
            ok: true,
            msg: "renew del token",
            user: {
                uid,
                name,
                role,
            },
            token,
        });
    } catch (error) {
        console.log(error);
        return resp.status(500).json({
            ok: false,
            msg: "Error al renovar el token",
        });
    }
};

export const obtenerPerfil = async (req, resp) => {
    try {
        const { uid, name, role } = req.user;

        return resp.status(200).json({
            ok: true,
            msg: "Perfil de usuario",
            user: { uid, name, role },
        });
    } catch (error) {
        console.log(error);
        return resp.status(500).json({
            ok: false,
            msg: "Error al obtener el perfil",
        });
    }
};
