import Axios from "axios";
import urljoin from "url-join";
import MockAdapter from "axios-mock-adapter";

import { BASE_URL } from "./config.common.js";

const createAxios = ({ url }) => {
  const axios = Axios.create({ baseURL: urljoin(BASE_URL, url) });
  const mock = new MockAdapter(axios, { onNoMatch: "passthrough" });
  mock.onPost("").reply(500);
  mock.onDelete(/.*/).reply(500);
  return axios;
};
export default () => ({
  createAxios,
});
