import { validationResult } from "express-validator";

export const validateInputs = (req, res, next) => {

    const erroresAll = validationResult(req);

    if (!erroresAll.isEmpty()) {
        return res.status(400).json({
            ok: false,
            errors: erroresAll.mapped(),
        });
    }
    next();
};

