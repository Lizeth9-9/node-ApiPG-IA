import bcrypt from "bcryptjs";

export const passwordEncrip = (password)=>{
  //encriptar la contaseña
        const salt = bcrypt.genSaltSync(10);
         return bcrypt.hashSync(password, salt);
}

export const compararPassword =  (passwordPlana, passwordHasheada) => {
    return bcrypt.compareSync(passwordPlana, passwordHasheada);
    
};      