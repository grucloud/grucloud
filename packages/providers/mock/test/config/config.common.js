import Axios from "axios";
import MockAdapter from "axios-mock-adapter";
import urljoin from "url-join";
import { pipe, tap } from "riocuru";

export const BASE_URL = "http://localhost:8089";

export const mockConfig =
  (register, { baseURL, options } = {}) =>
  () => ({
    createAxios: pipe(
      ({ url } = {}) => ({ baseURL: baseURL ?? urljoin(BASE_URL, url) }),
      Axios.create,
      tap(pipe((axios) => new MockAdapter(axios, options), register))
    ),
  });
