import {Router} from 'express'
import  * as controller from './auth.controller.js'
import RegisterDto from '../../../common/middleware/validate.js'
import validate from '../../../common/middleware/validate.js'

const router = Router()

router.post('/register', validate(RegisterDto), controller.register)


export default router