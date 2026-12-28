import joi from 'joi';
import BaseDto from '../../../common/dto/base.dto.js';

class RegisterDto extends BaseDto {
  
    static schema = joi.object({
        username: joi.string().min(3).max(30).required(),
        email: joi.string().email().required(),
        password: joi.string().min(6).required(),
        confirmPassword: joi.string().valid(joi.ref('password')).required(),
        role: joi.string().valid('customer', 'admin', 'seller').default('customer'),
    });

}

export default RegisterDto;