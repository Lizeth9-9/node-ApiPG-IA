import express from "express";
import { check, param } from "express-validator";
import {
    todosLosServicios,
    crearServicio,
    actualizarServicioId,
    borrarServicioId,
} from "../controllers/serviciosControllers.js";
import { validateInputs } from "../middelwares/validacionInputs.js";

const rutasServicios = express.Router();

/**
 * Devuelve la lista completa de servicios.
 * @openapi
 * /api/v1/servicios:
 *   get:
 *     summary: Lista todos los servicios
 *     description: Lee la tabla "servicios" y devuelve todos sus registros.
 *     tags: [Servicios]
 *     responses:
 *       200:
 *         description: Lista de servicios obtenida correctamente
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
 *                   example: "aca se reciben todos los servicios correctamente"
 *                 allService:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasServicios.get("/", todosLosServicios); //lee todos los servicios desde controlers

/**
 * Crea un servicio nuevo.
 * @openapi
 * /api/v1/servicios:
 *   post:
 *     summary: Crea un servicio
 *     description: >
 *       El campo "nombre" es obligatorio. "descripcion" es opcional porque
 *       en la base de datos la columna permite NULL.
 *     tags: [Servicios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       201:
 *         description: Servicio creado correctamente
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
 *                   example: "servicio creado correctamente"
 *                 nuevoServicio:
 *                   type: array
 *                   description: Filas que devuelve PostgreSQL (el servicio creado)
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       400:
 *         $ref: '#/components/responses/PeticionInvalida'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasServicios.post(
    "/",
    [
        check("nombre", "nombre del servicio").trim().not().isEmpty().escape(),
        check("descripcion", "descripcion del servicio")
            .trim()
            .not()
            .isEmpty()
            .escape(),
        validateInputs,
    ],
    crearServicio,
);

/**
 * Actualiza la descripcion de un servicio.
 * @openapi
 * /api/v1/servicios/{id}:
 *   put:
 *     summary: Actualiza la descripcion de un servicio
 *     description: >
 *       Solo se puede cambiar la descripcion, el nombre no se modifica.
 *       El id debe ser numerico (es la clave primaria de la tabla).
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id del servicio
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
 *         description: Servicio actualizado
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
 *                   example: "servicio actualizado"
 *                 servicioActualizado:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       400:
 *         $ref: '#/components/responses/PeticionInvalida'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasServicios.put(
    "/:id",
    [param("id", "El id debe ser numero entero").isInt(), validateInputs],

    actualizarServicioId,
);

/**
 * Elimina un servicio por su id.
 * @openapi
 * /api/v1/servicios/{id}:
 *   delete:
 *     summary: Elimina un servicio
 *     tags: [Servicios]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Id del servicio
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Servicio eliminado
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
 *                   example: "servicio eliminado"
 *                 servicioEliminado:
 *                   type: array
 *                   description: Filas que devuelve PostgreSQL (el servicio borrado)
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
rutasServicios.delete(
    "/:id",
    [param("id", "el id debe ser numero entero").isInt(), validateInputs],
    borrarServicioId,
);

export default rutasServicios;
