import express from "express";
import { check, param } from "express-validator";
import {
    actualizarProductoId,
    borrarProductoId,
    crearProducto,
    todosLosProductos,
} from "../controllers/productosControllers.js";
import { validateInputs } from "../middelwares/validacionInputs.js";
import { validacionjwt } from "../middelwares/validacionjwt.js";
import { validarRol } from "../middelwares/validarRol.js";

const rutasProductos = express.Router();
rutasProductos.get("/", todosLosProductos);
rutasProductos.use(validacionjwt) //Se ejecuta primero en TODAS las de abajo
/**
 * Devuelve la lista completa de productos.
 * @openapi
 * /api/v1/productos:
 *   get:
 *     summary: Lista todos los productos
 *     description: Lee la tabla "productos" y devuelve todos sus registros.
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 mensaje:
 *                   type: string
 *                   example: "aca se reciben todos los productos correctamente"
 *                 allproduct:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */


/**
 * Crea un producto nuevo.
 * @openapi
 * /api/v1/productos:
 *   post:
 *     summary: Crea un producto
 *     description: >
 *       El campo "nombre" es obligatorio y no puede estar vacío.
 *       Si no se envia "descripcion", se guarda el valor por defecto de
 *       la tabla: "Sin descripción".
 *     tags: [Productos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       201:
 *         description: Producto creado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 mensaje:
 *                   type: string
 *                   example: "producto creado correctamente"
 *                 nuevoProducto:
 *                   type: array
 *                   description: Filas que devuelve PostgreSQL (el producto creado)
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       400:
 *         $ref: '#/components/responses/PeticionInvalida'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasProductos.post(
    "/",
    [validarRol("admin"),
        check("nombre", "El nombre del producto es obligatorio")
            .trim()
            .notEmpty(),
        check("descripcion", "La descripcion debe ser texto").optional().trim(),
        validateInputs,
    ],
    crearProducto,
);

/**
 * Actualiza la descripcion de un producto.
 * @openapi
 * /api/v1/productos/{id}:
 *   put:
 *     summary: Actualiza la descripcion de un producto
 *     description: >
 *       Solo se puede cambiar la descripcion, el nombre no se modifica.
 *       El id debe ser un entero positivo (es la clave primaria de la tabla)
 *       y la descripcion es obligatoria y no puede estar vacía.
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id del producto
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ActualizarDescripcion'
 *     responses:
 *       200:
 *         description: Producto actualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 mensaje:
 *                   type: string
 *                   example: "producto actualizado"
 *                 productoActualizado:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       400:
 *         $ref: '#/components/responses/PeticionInvalida'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasProductos.put(
    "/:id",
    [validarRol("admin"),
        param("id", "El id debe ser un numero entero").isInt({ min: 1 }),
        check("descripcion", "El campo descripcion es obligatorio")
            .trim()
            .notEmpty(),
        validateInputs,
    ],
    actualizarProductoId,
);

/**
 * Elimina un producto por su id.
 * @openapi
 * /api/v1/productos/{id}:
 *   delete:
 *     summary: Elimina un producto
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id del producto
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Producto eliminado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 mensaje:
 *                   type: string
 *                   example: "producto eliminado"
 *                 productoEliminado:
 *                   type: array
 *                   description: Filas que devuelve PostgreSQL (el producto borrado)
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasProductos.delete(
    "/:id",
    [validarRol("admin"),
        param("id", "El id debe ser un numero entero").isInt({ min: 1 }),
        validateInputs,
    ],
    borrarProductoId,
);

export default rutasProductos;
