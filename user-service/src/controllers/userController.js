const userService = require("../services/userService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

exports.getAllUsers = async (request, response) => {
  try {
    const allUsers = await userService.getAllUsers();

    if (allUsers.length === 0)
      return response.send(successResponse("No users found."));

    return response.send(successResponse(allUsers, "users"));
  } catch (error) {
    response.status(500).send(errorResponse(error));
  }
};

exports.registerUser = async (request, response) => {
  try {
    const message = await userService.registerUserService(request.body);
    // console.log("message: ", message);

    if (message.affectedRows > 0)
      return response
        .status(201)
        .send(successResponse("User Registered Successfully."));
    else throw new Error("Something went wrong");
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY")
      return response.send(errorResponse("Email already exists!"));

    response.status(500).send(errorResponse(error.message));
  }
};

exports.loginUser = async (request, response) => {
  try {
    const token = await userService.loginUserService(request.body);
    return response.send(successResponse(token, "token"));
  } catch (error) {
    response.status(500).send(errorResponse(error.message || error));
  }
};

exports.getAllBooks = async (request, response) => {
  try {
    const allBooks = await userService.getAllBooks();

    return response.send(allBooks);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};
