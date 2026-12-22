import assert from "assert";
import {
  assign,
  every,
  get,
  identity,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";
import { httpRequest } from "./HttpClient.js";
import { decodeJwt } from "jose";
import createLogger from "./logger.js";
const logger = createLogger({ prefix: "JWT" });

const requestJwt = ({ tokenUrl, subject, client_secret, audience }) =>
  pipe(
    tap(() => {
      assert(tokenUrl);
      assert(subject);
      assert(client_secret);
    }),
    () => ({
      grant_type: "client_credentials",
      client_id: subject,
      client_secret,
    }),
    when(() => audience, assign({ aud: () => audience })),
    (data) => ({
      method: "POST",
      url: tokenUrl,
      headers: { "content-type": "application/x-www-form-urlencoded" },
      data: new URLSearchParams(data),
    }),
    httpRequest,
    get("data.access_token"),
    tap((access_token) => {
      assert(access_token);
    }),
    tap(pipe(decodeJwt))
  )();

export const getWebIdentityToken = ({ audience }) =>
  pipe(
    process.env,
    switchCase(
      ({
        GRUCLOUD_OAUTH_SERVER,
        GRUCLOUD_OAUTH_CLIENT_SECRET,
        GRUCLOUD_OAUTH_SUBJECT,
      }) =>
        pipe(
          [
            GRUCLOUD_OAUTH_SERVER,
            GRUCLOUD_OAUTH_CLIENT_SECRET,
            GRUCLOUD_OAUTH_SUBJECT,
          ],
          every(identity)
        ),
      ({
        GRUCLOUD_OAUTH_SERVER,
        GRUCLOUD_OAUTH_CLIENT_SECRET,
        GRUCLOUD_OAUTH_SUBJECT,
      }) => {
        logger.debug(`fetch a jwt from ${GRUCLOUD_OAUTH_SERVER}`);
        return requestJwt({
          tokenUrl: GRUCLOUD_OAUTH_SERVER,
          subject: GRUCLOUD_OAUTH_SUBJECT,
          client_secret: GRUCLOUD_OAUTH_CLIENT_SECRET,
          audience,
        });
      },
      get("GRUCLOUD_OAUTH_TOKEN"),
      pipe(
        tap(() => {
          logger.info(`using GRUCLOUD_OAUTH_TOKEN`);
        }),
        get("GRUCLOUD_OAUTH_TOKEN"),
        (token) => Promise.resolve(token)
      ),
      pipe(
        () =>
          "GRUCLOUD_OAUTH_TOKEN or (GRUCLOUD_OAUTH_SERVER, GRUCLOUD_OAUTH_CLIENT_SECRET, GRUCLOUD_OAUTH_SUBJECT) missing",
        Error,
        (error) => Promise.reject(error)
      )
    )
  );
