import Axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { BASE_URL } from "./config.common.js";

const createAxios = ({ url }) => {
  const axios = Axios.create({ baseURL: BASE_URL });
  const mock = new MockAdapter(axios);
  mock.onGet("").reply(404);
  return axios;
};

export default () => ({
  createAxios,
});
