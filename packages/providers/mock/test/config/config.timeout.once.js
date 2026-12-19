import Axios from "axios";
import MockAdapter from "axios-mock-adapter";
import urljoin from "url-join";

import { BASE_URL } from "./config.common.js";

const createAxios = ({ url }) => {
  const axios = Axios.create({ baseURL: urljoin(BASE_URL, url) });
  const mock = new MockAdapter(axios, { onNoMatch: "passthrough" });
  mock
    .onGet(/.*/)
    .timeoutOnce()
    .onPost(/.*/)
    .timeoutOnce()
    .onDelete(/.*/)
    .timeoutOnce();
  return axios;
};

export default () => ({
  createAxios,
});
