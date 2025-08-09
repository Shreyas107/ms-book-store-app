const axios = require("axios");
const { BOOK_SERVICE_URL } = require("../config");

exports.callBookService = (path, method = "GET", data = {}, token = null) => {
  return axios({
    url: `${BOOK_SERVICE_URL}${path}`,
    method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    data,
  });
};
