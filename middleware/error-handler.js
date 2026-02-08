const { custom } = require('joi')
// const { CustomAPIError } = require('../errors')
const { StatusCodes } = require('http-status-codes')

const errorHandlerMiddleware = (err, req, res, next) => {

  let customError = {
    statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    msg:err.message || 'Something went wrong. Try again later'
  }
  // if (err instanceof CustomAPIError) {
  //   return res.status(err.statusCode).json({ msg: err.message })
  // }
  if (err.name === "CastError") {
    customError.msg = `id: ${err.value} not found. Enter the correct jobId.`
    customError.statusCode = 404
  }

  if (err.name === "ValidationError") {
    customError.msg = Object.values(err.errors).map((item) => item.message).join(', ')
    customError.statusCode = 400
  }

  if (err.code && err.code === 11000) {
    customError.msg = `Duplicate value entered for the ${Object.keys(err.keyValue)} field. Enter a different ${Object.keys(err.keyValue)}.`
    customError.statusCode = 400
  }

  return res.status(customError.statusCode).json({ msg: customError.msg })
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({err})
}

module.exports = errorHandlerMiddleware
