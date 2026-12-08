import express from "express";
import "dotenv/config";
import helmet from "helmet";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger.js";
import { pool } from "./config/db-connect.js";
import cookieParser from "cookie-parser";
import rutasServicios from "./routers/serviciosRouters.js";
import rutasProductos from "./routers/productosRouters.js";
import rutasAutenticacion from "./routers/UsersRouters.js";
import routerUpload from "./routers/uploadRouters.js";



const app = express();
const PORT = process.env.PORT || 3001;

// CORS
// Lista blanca de origenes separada por comas en .env (CORS_ORIGIN).
// Con credentials:true NO se puede usar "*": deben ser origenes explicitos.
const origenesPermitidos = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origen) => origen.trim())
    .filter(Boolean);

app.use(
    cors({
        origin: origenesPermitidos, // lista explicita (obligatorio con cookies)
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: true, // el navegador enviara cookies
        maxAge: 86400, // cachea el preflight 1 dia
        optionsSuccessStatus: 204,
    })
);

//RUTAS

// DOCUMENTACION (Swagger)
// Se monta ANTES de helmet porque el CSP de helmet bloquea los estilos
// y scripts propios de la pagina de Swagger UI. El resto de la API si
// recibe las cabeceras de seguridad de helmet.
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Devuelve el JSON de la especificacion (util para importar en Postman)
app.get("/api-docs.json", (req, resp) => resp.json(swaggerSpec));

// HEALTH CHECK
// Render lo usa para comprobar que el servicio (y la base) responden.
app.get("/health", async (req, resp) => {
    try {
        await pool.query("SELECT 1");
        resp.json({ ok: true, mensaje: "API y base de datos funcionando" });
    } catch (error) {
        resp.status(503).json({
            ok: false,
            mensaje: "Base de datos no disponible",
        });
    }
});

//SERVICIOS

// get get all services api/v1/servicios   en app
app.use(cookieParser());
app.use(express.urlencoded());
app.use(express.json());
app.use(helmet());
app.use("/api/v1/servicios", rutasServicios); // ACA QUEDA LLAMADA app COMO EN SERVICIOS//
app.use("/api/v1/productos", rutasProductos); // ACA QUEDA LLAMADA app COMO EN PRODUCTOS//
app.use("/api/v1/auth", rutasAutenticacion); // ACA QUEDA LLAMADA app de autenticacion//
app.use("/api/v1/uploads", routerUpload);// ACA QUEDA LLAMADA app de multer subida de archivos desde formularios//



app.listen(PORT, () => {
    console.log(`servidor a la escucha del puerto ${PORT}`);
});
