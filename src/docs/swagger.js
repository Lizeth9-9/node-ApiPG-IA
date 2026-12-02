import path from "node:path";
import swaggerJsdoc from "swagger-jsdoc";

/**
 * Configuracion base de la documentacion Swagger (OpenAPI 3.0.3).
 *
 * Aqui solo se define la "cabecera" de la documentacion: titulo, servidor,
 * esquemas reutilizables, etc. Las rutas (paths) NO se escriben aqui, se
 * escriben con comentarios `@openapi` dentro de cada archivo de `src/routers`,
 * y swagger-jsdoc las lee automaticamente.
 *
 * @type {import("swagger-jsdoc").Options}
 */
const options = {
    definition: {
        openapi: "3.0.3",
        info: {
            title: "API de Servicios y Productos",
            version: "1.0.0",
            description:
                "API REST con Express y PostgreSQL para gestionar servicios y productos. " +
                "Documentacion interactiva generada con JSDoc + Swagger.",
        },
        servers: [
            {
                // "/" es relativo al propio servidor: funciona igual en local
                // y en Render. Se puede sobreescribir con PUBLIC_URL.
                url: process.env.PUBLIC_URL || "/",
                description: process.env.PUBLIC_URL
                    ? "Servidor desplegado"
                    : "Mismo origen (relativo)",
            },
        ],
        tags: [
            { name: "Servicios", description: "CRUD de la tabla servicios" },
            { name: "Productos", description: "CRUD de la tabla productos" },
        ],
        components: {
            schemas: {
                Servicio: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        nombre: { type: "string", example: "full stack" },
                        descripcion: {
                            type: "string",
                            nullable: true,
                            example: "html y css y js",
                        },
                    },
                },
                ServicioInput: {
                    type: "object",
                    required: ["nombre"],
                    properties: {
                        nombre: { type: "string", example: "full stack" },
                        descripcion: {
                            type: "string",
                            nullable: true,
                            example: "html y css y js",
                        },
                    },
                },
                Producto: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        nombre: { type: "string", example: "pan" },
                        descripcion: {
                            type: "string",
                            nullable: true,
                            example: "leche, mantequilla y azucar",
                        },
                    },
                },
                ProductoInput: {
                    type: "object",
                    required: ["nombre"],
                    properties: {
                        nombre: { type: "string", example: "pan" },
                        descripcion: {
                            type: "string",
                            nullable: true,
                            example: "leche, mantequilla y azucar",
                            description:
                                "Si no se envia, se guarda 'Sin descripción' (COALESCE en el INSERT)",
                        },
                    },
                },
                ActualizarDescripcion: {
                    type: "object",
                    required: ["descripcion"],
                    properties: {
                        descripcion: {
                            type: "string",
                            nullable: true,
                            example: "descripcion actualizada",
                        },
                    },
                },
                Error: {
                    type: "object",
                    properties: {
                        ok: { type: "boolean", example: false },
                        mensaje: { type: "string", example: "Error del servidor" },
                    },
                },
            },
            responses: {
                ErrorServidor: {
                    description: "Error interno del servidor o de la base de datos",
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Error" },
                        },
                    },
                },
                NoEncontrado: {
                    description: "No existe un registro con ese id",
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Error" },
                        },
                    },
                },
                PeticionInvalida: {
                    description: "El body de la peticion no es valido",
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/Error" },
                        },
                    },
                },
            },
        },
    },
    // Archivos donde swagger-jsdoc busca los comentarios @openapi.
    // Se usa replaceAll porque la libreria glob de swagger-jsdoc necesita
    // barras "/" incluso en Windows (con "\" no encuentra los archivos).
    apis: [
        path
            .join(import.meta.dirname, "../routers/*.js")
            .replaceAll("\\", "/"),
    ],
};

/**
 * Documento OpenAPI ya generado, listo para servir con swagger-ui-express.
 * @type {object}
 */
export const swaggerSpec = swaggerJsdoc(options);
