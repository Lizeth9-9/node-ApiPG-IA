import express from "express";
import path from "path"; 
import { validacionjwt } from "../middelwares/validacionjwt.js";
import { upload } from "../middelwares/uploadMiddleware.js";
import { subirArchivo } from "../controllers/uploadControllers.js";

const routerUpload = express.Router();

routerUpload.post(
    "/", [validacionjwt, upload.single('file')], subirArchivo   );

export default routerUpload;
