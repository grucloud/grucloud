import Axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { joinUrl } from "@grucloud/core/utils/joinUrl.js";
import { pipe, tap } from "riocuru";

export const BASE_URL = "http://localhost:8089";

const mockUrl = joinUrl(BASE_URL);

export const mockConfig =
  (register, { baseURL, options } = {}) =>
  () => ({
    createAxios: pipe(
      ({ url } = {}) => ({ baseURL: baseURL ?? mockUrl(url) }),
      Axios.create,
      tap(pipe((axios) => new MockAdapter(axios, options), register))
    ),
  });
