import { pool } from "../config/db-connect.js";
import { productosQueries } from "../bbdd/consultas.js";

/**
 * Modelo de la tabla `productos`.
 * Se encarga de hablar con PostgreSQL; los controllers no escriben SQL.
 * @type {object}
 */
export const ProductosModel = {
    /**
     * Obtiene todos los productos (SELECT * FROM productos).
     * @async
     * @returns {Promise<Object[]>} Array con todos los productos ({ id, nombre, descripcion }).
     * @throws {Error} Si la consulta SQL falla.
     */
    async findAll() {
        try {
            const query = productosQueries.getAllProducts;
            const resp = await pool.query(query);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Inserta un producto nuevo y devuelve la fila creada.
     * @async
     * @param {string} nombre - Nombre del producto (obligatorio).
     * @param {string} descripcion - Descripcion del producto (puede ser null).
     * @returns {Promise<Object[]>} Array con el producto recien creado.
     * @throws {Error} Si la consulta SQL falla.
     */
    async create(nombre, descripcion) {
        try {
            const query = productosQueries.createAProducts;
            const resp = await pool.query(query, [nombre, descripcion]);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Actualiza la descripcion de un producto.
     * @async
     * @param {string|number} id - Id del producto a modificar.
     * @param {string} nuevaDescripcion - Nueva descripcion.
     * @returns {Promise<Object[]>} Array con la fila actualizada, o [] si el id no existe.
     * @throws {Error} Si la consulta SQL falla.
     */
    async updateById(id, nuevaDescripcion) {
        try {
            const query = productosQueries.updateAProducts;
            const resp = await pool.query(query, [nuevaDescripcion, id]);
            return resp.rows;
        } catch (error) {
            throw error;
        }
    },

    /**
     * Elimina un producto por su id.
     * @async
     * @param {string|number} id - Id del producto a borrar.
     * @returns {Promise<Object[]>} Array con la fila borrada, o [] si el id no existe.
     * @throws {Error} Si la consulta SQL falla.
     */
    async deleteById(id) {
        try {
            const query = productosQueries.deleteAProductsById;
            const resp = await pool.query(query, [id]);
            return resp.rows || null;
        } catch (error) {
            throw error;
        }
    },
};
