import User from "../../../common/models/user.model.js";
import { generateToken } from "../../../common/utils/token.js";
const register = async ({ name, email, password, role }) => {
  //  let userObj = await User.create({name,email, password,role})
  const existingUser = await User.findOne({ email });
  if (existingUser) throw ApiError.conflict("Email already exists");

  const { rowToken, hashedToken } = generateToken();
  const user = await User.create({
    name,
    email,
    password,
    role,
    verificationToken: hashedToken,
  });

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.verificationToken;

  return userObj;
};

export { register };

// tokens are just long string we can use crypto also
