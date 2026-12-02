# API de Servicios y Productos (Node + Express + PostgreSQL)

API REST pequeña para gestionar dos recursos: **servicios** y **productos**.
Está documentada con **JSDoc** y **Swagger (OpenAPI 3.0.3)**.

## Requisitos

- Node.js 20 o superior
- PostgreSQL con la base de datos `node-primera api conectar SQL` y estas tablas:

```sql
CREATE TABLE servicios (
    id          SERIAL PRIMARY KEY,
    nombre      VARCHAR NOT NULL,
    descripcion TEXT
);

CREATE TABLE productos (
    id          SERIAL PRIMARY KEY,
    nombre      VARCHAR NOT NULL,
    descripcion TEXT DEFAULT 'Sin descripción'
);
```

## Instalación

```bash
npm install
```

## Configuración (`.env`)

El proyecto **no incluye** el archivo `.env`: usa la plantilla `.env.example`.
Cópiala y completa los valores en tu máquina:

```bash
cp .env.example .env          # Linux / macOS
Copy-Item .env.example .env   # Windows (PowerShell)
```

Contenido de ejemplo, igual que `.env.example` (sin datos reales):

```env
# Puerto del servidor
PORT=3001

# CORS: origenes autorizados, separados por coma y sin espacios
CORS_ORIGIN=http://localhost:5173,http://localhost:3000

# URL publica para Swagger (opcional). Si se omite, usa rutas relativas.
# PUBLIC_URL=https://tu-api.onrender.com

# Conexion a PostgreSQL (local)
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME="nombre_de_tu_base"
DB_USER=tu_usuario
DB_PASSWORD=tu_password_aqui

# En la nube (Render) usa la cadena de conexion en lugar de las DB_*.
# Si DATABASE_URL esta definida, tiene prioridad sobre DB_HOST/DB_USER/etc.
# DATABASE_URL=postgresql://usuario:password@host:5432/base
# DB_SSL=require   (pon "disable" para desactivar SSL)

# Cuando el frontend este desplegado, anade su URL real a CORS_ORIGIN:
# CORS_ORIGIN=http://localhost:5173,http://localhost:3000,https://tu-front.vercel.app
```

Variables disponibles:

| Variable | Para qué sirve | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor | `3001` |
| `CORS_ORIGIN` | Orígenes permitidos, separados por coma y sin espacios | `http://localhost:5173,http://localhost:3000` |
| `PUBLIC_URL` | URL pública para la documentación Swagger (opcional) | `https://mi-api.onrender.com` |
| `DB_HOST` | Host de PostgreSQL local | `127.0.0.1` |
| `DB_PORT` | Puerto de PostgreSQL local | `5432` |
| `DB_NAME` | Nombre de la base de datos | `nombre_de_tu_base` |
| `DB_USER` | Usuario de PostgreSQL | `tu_usuario` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `tu_password` |
| `DATABASE_URL` | Cadena de conexión completa (nube). Tiene prioridad sobre las `DB_*` | `postgresql://usuario:password@host:5432/base` |
| `DB_SSL` | Fuerza o desactiva SSL al usar `DATABASE_URL` | `require` / `disable` |

Los valores reales van **solo** en tu `.env` local o en el panel de Render.
Nunca se suben al repositorio.

### Seguridad

- `.env` está en `.gitignore`; no lo fuerces con `git add -f`.
- Si alguna vez compartiste tu `.env` (chat, captura, zip), **rota** la contraseña
  de la base de datos y actualiza el valor.
- En el repositorio solo debe existir `.env.example`, con placeholders.

## CORS

Los orígenes autorizados se definen en `.env` con `CORS_ORIGIN` (separados por
coma y sin espacios). Por defecto: `http://localhost:5173` y
`http://localhost:3000`. Cuando el frontend esté desplegado, añade su URL real a
esa misma lista.

La configuración usa `credentials: true`, así que el frontend debe enviar las
credenciales de forma explícita:

```js
fetch("http://localhost:3001/api/v1/servicios", { credentials: "include" });

axios.create({ withCredentials: true });
```

> Con `credentials: true` no se puede usar `origin: "*"`: los orígenes deben ser
> explícitos. Si front y API están en dominios distintos, las cookies necesitan
> `SameSite=None; Secure` y HTTPS.

## Arrancar el servidor

```bash
npm run dev     # con nodemon (recarga automática)
npm start       # modo normal
```

Servidor: <http://localhost:3001>
Documentación Swagger: <http://localhost:3001/api-docs>
Especificación en JSON: <http://localhost:3001/api-docs.json>

## Endpoints

### Servicios

| Método | Ruta | Qué hace | Respuestas |
|---|---|---|---|
| GET | `/api/v1/servicios` | Lista todos los servicios | 200, 500 |
| POST | `/api/v1/servicios` | Crea un servicio | 201, 400, 500 |
| PUT | `/api/v1/servicios/:id` | Actualiza la descripción | 200, 400, 404, 500 |
| DELETE | `/api/v1/servicios/:id` | Elimina un servicio | 200, 404, 500 |

### Productos

| Método | Ruta | Qué hace | Respuestas |
|---|---|---|---|
| GET | `/api/v1/productos` | Lista todos los productos | 200, 500 |
| POST | `/api/v1/productos` | Crea un producto | 201, 400, 500 |
| PUT | `/api/v1/productos/:id` | Actualiza la descripción | 200, 400, 404, 500 |
| DELETE | `/api/v1/productos/:id` | Elimina un producto | 200, 404, 500 |

### Ejemplos

Crear un servicio:

```bash
curl -X POST http://localhost:3001/api/v1/servicios \
  -H "Content-Type: application/json" \
  -d '{"nombre": "full stack", "descripcion": "html y css y js"}'
```

Actualizar su descripción:

```bash
curl -X PUT http://localhost:3001/api/v1/servicios/1 \
  -H "Content-Type: application/json" \
  -d '{"descripcion": "html, css y javascript"}'
```

Respuesta de error (ejemplo de un id que no existe):

```json
{ "ok": false, "mensaje": "Servicio no encontrado" }
```

## Estructura del proyecto

```
src/
├─ app.js                 arranque de Express, helmet y montaje de rutas
├─ config/
│  └─ db-connect.js       pool de conexiones a PostgreSQL
├─ docs/
│  ├─ swagger.js          configuración de la documentación OpenAPI
│  ├─ generate.js         script que genera los archivos json/yaml
│  ├─ swagger.json        especificación generada (JSON)
│  └─ swagger.yaml        especificación generada (YAML)
├─ bbdd/
│  └─ consultas.js        todo el SQL en un solo sitio
├─ models/                consultas a la base de datos (findAll, create, updateById, deleteById)
├─ controllers/           reciben req/resp y validan la entrada
└─ routers/               rutas + documentación @openapi de cada endpoint

postman/
└─ API-Servicios-Productos.postman_collection.json   colección para importar en Postman
```

## Cómo está documentado

- Cada función tiene su bloque JSDoc (`@async`, `@param`, `@returns`, `@throws`).
- Cada ruta de `src/routers` lleva un comentario `@openapi` con su definición, y
  `src/docs/swagger.js` los recoge con `swagger-jsdoc`.
- Los esquemas reutilizables (`Servicio`, `Producto`, `Error`...) están en
  `src/docs/swagger.js`.

## Generar swagger.json y swagger.yaml

```bash
npm run docs
```

Escribe `src/docs/swagger.json` y `src/docs/swagger.yaml` con la misma
especificación que muestra Swagger UI. Esos dos archivos son solo para entregar
o importar en Postman; la app no los necesita para funcionar.

> Hay que volver a ejecutar `npm run docs` cada vez que se cambie una ruta o un
> esquema, porque los archivos no se actualizan solos.

## Colección de Postman

El archivo `postman/API-Servicios-Productos.postman_collection.json` ya contiene
todas las peticiones listas para probar.

1. Abre Postman.
2. **File → Import** y elige ese archivo (o arrástralo a la ventana).
3. Arranca el servidor con `npm run dev`.
4. Ejecuta cualquier petición de la carpeta **Servicios** o **Productos**.

Trae 12 peticiones en tres carpetas:

| Carpeta | Contenido |
|---|---|
| Servicios | Listar, crear, actualizar y eliminar |
| Productos | Listar, crear, actualizar y eliminar |
| Casos de error | Ejemplos de 400 y 404 con la respuesta documentada |

Cada petición tiene su descripción, su body de ejemplo y una respuesta de
ejemplo guardada (se ve en la pestaña **Example** sin necesidad de ejecutarla).

Las variables de la colección son `baseUrl` (`http://localhost:3001`),
`servicioId` y `productoId` (por defecto `1`). El `:id` de las peticiones usa
esas variables, así que puedes cambiarlas una sola vez desde
**Variables** de la colección y afecta a todas.

> Ojo con `DELETE`: borra de verdad el registro de la base de datos.

## Cosas a tener en cuenta

- El `PUT` **solo** actualiza la `descripcion`; el `nombre` no se puede cambiar.
- `nombre` es obligatorio (400 si falta). `descripcion` es opcional en el `POST`,
  pero el `PUT` la exige para no borrarla sin querer.
- En `productos`, si se crea sin `descripcion` se guarda **"Sin descripción"**
  (lo aplica un `COALESCE` en el `INSERT`, porque `pg` enviaría `NULL` y se
  saltaría el `DEFAULT` de la tabla).
- El `:id` debe ser numérico. Si se envía texto (ej. `/servicios/abc`), PostgreSQL
  devuelve un error y la API responde **500**.
- No hay autenticación ni tests automáticos.
- La página de Swagger se monta antes de `helmet()` porque el CSP de helmet
  bloquea los estilos de Swagger UI. El resto de la API sí usa helmet.
