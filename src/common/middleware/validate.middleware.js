import ApiError from '../utils/apiError.js';

const validate = (Dtoclass) => {
    return (req, res, next) => {

        const { errors ,value } = Dtoclass.schema.validate(req.body, { abortEarly: false, stripUnknown: true });

        if (errors) {   
            return next(ApiError.badRequest(`Validation error: ${errors.join(', ')}`));
        }

        req.validatedData = value;
        next();
    }
};


export default validate;