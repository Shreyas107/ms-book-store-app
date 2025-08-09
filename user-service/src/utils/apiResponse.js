exports.successResponse = (data, key = "message") => {
  return {
    status: "success",
    [key]: data,
  };
};

exports.errorResponse = (error) => {
  return {
    status: "error",
    message: error,
  };
};
