import { pool } from "../config/db-connect.js";
import { servicioQueries } from "../bbdd/consultas.js";

/**
 * Modelo de la tabla `servicios`.
 * Se encarga de hablar con PostgreSQL; los controllers no escriben SQL.
 * @type {object}
 */
export const serviciosModel = {
    /**
     * Obtiene todos los servicios (SELECT * FROM servicios).
     * @async
     * @returns {Promise<Object[]>} Array con todos los servicios ({ id, nombre, descripcion }).
     * @throws {Error} Si la consulta SQL falla.
     */
    async findAll() {
        try {
            const query = servicioQueries.getAllServices;
            const resp = await pool.query(query);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Inserta un servicio nuevo y devuelve la fila creada.
     * @async
     * @param {string} nombre - Nombre del servicio (obligatorio).
     * @param {string} descripcion - Descripcion del servicio (puede ser null).
     * @returns {Promise<Object[]>} Array con el servicio recien creado.
     * @throws {Error} Si la consulta SQL falla.
     */
    async create(nombre, descripcion) {
        try {
            const query = servicioQueries.createAService;
            const resp = await pool.query(query, [nombre, descripcion]);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Actualiza la descripcion de un servicio.
     * @async
     * @param {string|number} id - Id del servicio a modificar.
     * @param {string} nuevaDescripcion - Nueva descripcion.
     * @returns {Promise<Object[]>} Array con la fila actualizada, o [] si el id no existe.
     * @throws {Error} Si la consulta SQL falla.
     */
    async updateById(id, nuevaDescripcion) {
        try {
            const query = servicioQueries.updateAService;
            const resp = await pool.query(query, [nuevaDescripcion, id]);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Elimina un servicio por su id.
     * @async
     * @param {string|number} id - Id del servicio a borrar.
     * @returns {Promise<Object[]>} Array con la fila borrada, o [] si el id no existe.
     * @throws {Error} Si la consulta SQL falla.
     */
    async deleteById(id) {
        try {
            const query = servicioQueries.deleteAServiceById;
            const resp = await pool.query(query, [id]);
            return resp.rows || null;
        } catch (error) {
            throw error;
        }
    },
};
