import {
  all,
  and,
  eq,
  filterOut,
  get,
  identity,
  isEmpty,
  map,
  pipe,
  size,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import Logger from "@grucloud/core/logger.js";
import { assignTagsSort } from "./AwsCommon.js";

const logger = Logger({ prefix: "AwsProvider" });

// The AWS Emulator does not implement all the operations. gc also lists types which are not used,
// "EC2::VerifiedAccessGroup" for a security group: they are empty there.
const isNotImplementedByEmulator = and(
  () => process.env.AWS_ENDPOINT_URL,
  eq(get("name"), "NotImplemented")
);

const EMPTY = { items: [], total: 0 };

export const getListHof = ({ getList, spec }) =>
  tryCatch(
    pipe(
      tap(() => {
        logger.debug(`getList ${spec.groupType}`);
      }),
      getList,
      map(assignTagsSort),
      filterOut(isEmpty),
      all({ items: identity, total: size }),
      tap(({ total }) => {
        logger.debug(`getList ${spec.groupType} total: ${total}`);
      })
    ),
    switchCase(
      isNotImplementedByEmulator,
      pipe(
        tap(({ message }) => {
          logger.info(`getList #${spec.groupType} is empty, ${message}`);
        }),
        () => EMPTY
      ),
      pipe(
        tap((error) => {
          logger.error(`getList #${spec.groupType}, ${error}`);
        }),
        (error) => Promise.reject(error)
      )
    )
  );
