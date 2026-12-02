import { writeFile } from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";
import { swaggerSpec } from "./swagger.js";

/**
 * Genera los archivos swagger.json y swagger.yaml a partir de la misma
 * especificacion que usa Swagger UI (los comentarios @openapi de src/routers).
 *
 * Uso: npm run docs
 *
 * Hay que volver a ejecutarlo cada vez que se cambie una ruta o un esquema,
 * porque los archivos generados NO se actualizan solos.
 */
const carpetaDestino = import.meta.dirname;
const rutaJson = path.join(carpetaDestino, "swagger.json");
const rutaYaml = path.join(carpetaDestino, "swagger.yaml");

// JSON con 2 espacios de sangria para que sea legible
await writeFile(rutaJson, JSON.stringify(swaggerSpec, null, 2) + "\n", "utf8");

// YAML tambien es texto plano, lo genera la libreria "yaml"
await writeFile(rutaYaml, YAML.stringify(swaggerSpec), "utf8");

console.log("Documentacion generada correctamente:");
console.log(" - src/docs/swagger.json");
console.log(" - src/docs/swagger.yaml");
