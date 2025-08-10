const axios = require("axios");
const { BOOK_CATEGORY_SERVICE_URL } = require("../config");

exports.callBookCategoryService = (
  path,
  method = "GET",
  data = {},
  token = null
) => {
  return axios({
    url: `${BOOK_CATEGORY_SERVICE_URL}${path}`,
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });
};

exports.callBookCategoryParamsService = (
  path,
  method = "GET",
  data,
  token = null
) => {
  return axios({
    url: `${BOOK_CATEGORY_SERVICE_URL}${path}`,
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: data,
  });
};
