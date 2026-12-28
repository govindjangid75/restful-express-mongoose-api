import User from '../../../common/models/user.model.js'

const register = async ({name,email, password,role}) => {
//  let userObj = await User.create({name,email, password,role})
    const existingUser = await User.findOne({email})
     if(existingUser)
        throw ApiError.conflict('Email already exists')


 return userObj


}

export {register}

// tokens are just long string we can use crypto also