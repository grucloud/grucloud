const assert = require("assert");
const { default: HttpClient } = require("@grucloud/core/HttpClient.js");
const { joinUrl } = require("@grucloud/core/utils/joinUrl.js");

const mockUrl = joinUrl("http://localhost:8089");

const createHttpClient = ({ url }) => {
  assert(url);
  return HttpClient({ baseURL: mockUrl(url) });
};

module.exports = () => ({ createHttpClient });
