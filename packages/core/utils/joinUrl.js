import { get, pipe, switchCase, replace } from "riocuru";

// A leading slash belongs to the provider path. Keep the API prefix and origin.
export const joinUrl = (baseURL) =>
  pipe(
    replace(/^\/+/, ""),
    switchCase(
      (path) => /^(?:[?#]|$)/.test(path),
      (path) => new URL(path, baseURL),
      (path) => new URL(`./${path}`, `${baseURL.replace(/\/+$/, "")}/`)
    ),
    get("href")
  );
