import Axios from "axios";
import MockAdapter from "axios-mock-adapter";

const createAxios = () => {
  const axios = Axios.create({ baseURL: "http://mock:1234" });
  const mock = new MockAdapter(axios);
  mock.onGet("").networkError();
  return axios;
};
export default () => ({
  createAxios,
});
