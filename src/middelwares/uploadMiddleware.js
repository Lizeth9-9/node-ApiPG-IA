import multer from "multer";

//config multer
const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb)=>{
        cb(null, Date.now() + '-' + file.originalname); //nombre unico 12345-foto.jpg
    }
});

export const upload = multer ({storage});