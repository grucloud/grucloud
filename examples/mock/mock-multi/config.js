const Axios = require("axios");
const assert = require("assert");
const { joinUrl } = require("@grucloud/core/utils/joinUrl.js");

const mockUrl = joinUrl("http://localhost:8089");

const createAxios = ({ url }) => {
  assert(url);
  return Axios.create({
    baseURL: mockUrl(url),
    headers: { "Content-Type": "application/json" },
  });
};

module.exports = () => ({ createAxios });
