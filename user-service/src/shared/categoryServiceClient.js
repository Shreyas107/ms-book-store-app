const axios = require("axios");
const { CATEGORY_SERVICE_URL } = require("../config");

exports.callCategoryService = (
  path,
  method = "GET",
  data = {},
  token = null
) => {
  return axios({
    url: `${CATEGORY_SERVICE_URL}${path}`,
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });
};
