const User = require("../models/User");
const { StatusCodes } = require("http-status-codes");
const {BadRequestError, UnauthenticatedError} = require("../errors");
const jwt = require('jsonwebtoken')


const register = async (req, res) => {

  // 

  // In order to hash a password, we will use the bcryptjs package.
  // It is done as a pre hook (middleware) in the User schema.

  // salt is a generated sequence of random bytes used by bcryptjs
  // The 10 in genSalt(10) stands for the complexity of salt
  // const salt = await bcrypt.genSalt(10);
  // const hashedPassword = await bcrypt.hash(password, salt)

  //uses a shallow copy of req.body in order to prevent mutations in edge cases
  // functionally it is the same as passing in req.body but, it's more bug-prone
  
  const user = await User.create({ ...req.body });
  
  //const token = jwt.sign({ userId:user._id, name:user.name }, 'jwtSecret', { expiresIn: '30d'})
  
  const token = user.createJWT()
  res.status(StatusCodes.CREATED).json({ user:{name:user.name}, token });

};
const login = async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    throw new BadRequestError('Please provide email and password')
  }

  const user = await User.findOne({email})
  //compare password
  
  if (!user) {
    throw new UnauthenticatedError('Invalid credentials')
  }
  
  const isPasswordCorrect = await user.comparePassword(password)
  if (!isPasswordCorrect) {
    throw new UnauthenticatedError('Invalid credentials')
  } 
  const token  = user.createJWT();

  res.status(StatusCodes.OK).json({user:{name:user.name}, token})
};

module.exports = {
  register,
  login,
};
