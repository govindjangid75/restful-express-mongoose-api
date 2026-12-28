import authService from './auth.service.js'
import ApiResponse from '../../../common/utils/apiResponse.js'

const register =async (req, res) => {
    
    const user = await authService.register(req.body)
    ApiResponse.success(res, user, 'User registered successfully',user)
}

export {register}