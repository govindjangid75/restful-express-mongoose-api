import joi from 'joi';

class BaseDto {
  static schema = joi.object({});


  static validate(data) {

    const { error ,value} =  this.schema.validate(data, { 
        abortEarly: false,
        stripUnknown: true,// remove unknown keys ddos attack
     })

     if (error) {
        const errors = error.details.map(detail => detail.message);
        // throw new Error(`Validation error: ${errors.join(', ')}`);
        return { errors: null, errors };
     }
   
  }
}


  export default BaseDto;