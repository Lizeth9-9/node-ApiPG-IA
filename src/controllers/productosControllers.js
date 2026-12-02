import { ProductosModel } from "../models/ProductoModel.js";

/**
 * Devuelve todos los productos guardados en la base de datos.
 * @async
 * @param {import("express").Request} req - Peticion HTTP (no se usa).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>}
 */
export const todosLosProductos = async (req, resp) => {
    try {
        const allproduct = await ProductosModel.findAll();

        resp.status(200).json({
            ok: true,
            mensaje: "aca se reciben todos los productos correctamente",
            allproduct, //frontend/cliente
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

/**
 * Crea un producto nuevo en la base de datos.
 *
 * El campo `nombre` es obligatorio (en la tabla es NOT NULL), por eso se
 * responde 400 si no viene. `descripcion` es opcional: si no se envia, el
 * COALESCE del INSERT guarda "Sin descripción".
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (body: nombre, descripcion).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 201 si se crea, 400 si falta nombre, 500 si falla la BD.
 */
export const crearProducto = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body;

        // Validacion basica antes de tocar la base de datos
        if (!nombre) {
            return resp.status(400).json({
                ok: false,
                mensaje: "El campo nombre es obligatorio",
            });
        }

        const nuevoProducto = await ProductosModel.create(nombre, descripcion);

        resp.status(201).json({
            ok: true,
            mensaje: "producto creado correctamente",
            nuevoProducto, //frontend/cliente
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
 * Actualiza la descripcion de un producto buscado por su id.
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (params: id, body: descripcion).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 200 si se actualiza, 400 si falta descripcion, 404 si no existe, 500 si falla la BD.
 */
export const actualizarProductoId = async (req, resp) => {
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

        const productoActualizado = await ProductosModel.updateById(
            id,
            descripcion,
        );

        // PostgreSQL devuelve un array vacio si no encontro ninguna fila
        if (productoActualizado.length === 0) {
            return resp.status(404).json({
                ok: false,
                mensaje: "Producto no encontrado",
            });
        }

        resp.status(200).json({
            ok: true,
            mensaje: `producto actualizado`,
            productoActualizado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor",
        });
    }
};

/**
 * Elimina un producto buscado por su id.
 *
 * @async
 * @param {import("express").Request} req - Peticion HTTP (params: id).
 * @param {import("express").Response} resp - Respuesta HTTP.
 * @returns {Promise<void>} 200 si se elimina, 404 si no existe, 500 si falla la BD.
 */
export const borrarProductoId = async (req, resp) => {
    try {
        const { id } = req.params;
        const productoEliminado = await ProductosModel.deleteById(id);

        // PostgreSQL devuelve un array vacio si no borro ninguna fila
        if (productoEliminado.length === 0) {
            return resp.status(404).json({
                ok: false,
                mensaje: "Producto no encontrado",
            });
        }

        resp.status(200).json({
            ok: true,
            mensaje: `producto eliminado`,
            productoEliminado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor",
        });
    }
};
