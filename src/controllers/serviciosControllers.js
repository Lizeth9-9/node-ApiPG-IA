import { serviciosModel } from "../models/ServicioModel.js";

/**
 * Devuelve todos los servicios guardados en la base de datos.
 * @async
 * @param {import("express").Request} req - Peticion HTTP (no se usa).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>}
 */
export const todosLosServicios = async (req, resp) => {
    try {

        const allService = await serviciosModel.findAll();

        resp.status(200).json({
            ok: true,
            mensaje: "aca se reciben todos los servicios correctamente",
            allService, //frontend/cliente
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
            
        });
    }
};

/**
 * Crea un servicio nuevo en la base de datos.
 *
 * El campo `nombre` es obligatorio (en la tabla es NOT NULL), por eso se
 * responde 400 si no viene. `descripcion` es opcional (la columna acepta NULL).
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (body: nombre, descripcion).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 201 si se crea, 400 si falta nombre, 500 si falla la BD.
 */
export const crearServicio = async (req, resp) => {
    try {
        
        const { nombre, descripcion } = req.body;

        // Validacion basica antes de tocar la base de datos
        if (!nombre) {
            return resp.status(400).json({
                ok: false,
                mensaje: "El campo nombre es obligatorio",
            });
        }

        const nuevoServicio = await serviciosModel.create(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            mensaje: "servicio creado correctamente",
            nuevoServicio, //frontend/cliente
        });
    } catch (error) {
        console.log(error, "error postgres");
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

/**
 * Actualiza la descripcion de un servicio buscado por su id.
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (params: id, body: descripcion).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 200 si se actualiza, 400 si falta descripcion, 404 si no existe, 500 si falla la BD.
 */
export const actualizarServicioId = async (req, resp) => {
    try {
        const { id } = req.params;
        const { descripcion } = req.body;

        // Si no mandan descripcion, el UPDATE la pondria en NULL sin querer
        if (descripcion === undefined) {
            return resp.status(400).json({
                ok: false,
                mensaje: "El campo descripcion es obligatorio",
            });
        }

        const servicioActualizado = await serviciosModel.updateById(
            id,
            descripcion,
        );

        // PostgreSQL devuelve un array vacio si no encontro ninguna fila
        if (servicioActualizado.length === 0) {
            return resp.status(404).json({
                ok: false,
                mensaje: "Servicio no encontrado",
            });
        }

        resp.status(200).json({
            ok: true,
            mensaje: `servicio actualizado`,
            servicioActualizado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor",
        });
    }
};

/**
 * Elimina un servicio buscado por su id.
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (params: id).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 200 si se elimina, 404 si no existe, 500 si falla la BD.
 */
export const borrarServicioId = async (req, resp) => {
    try {
        const { id } = req.params;
        const servicioEliminado = await serviciosModel.deleteById(id);

        // PostgreSQL devuelve un array vacio si no borro ninguna fila
        if (servicioEliminado.length === 0) {
            return resp.status(404).json({
                ok: false,
                mensaje: "Servicio no encontrado",
            });
        }

        resp.status(200).json({
            ok: true,
            mensaje: `servicio eliminado`,
            servicioEliminado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor",
        });
    }
};
