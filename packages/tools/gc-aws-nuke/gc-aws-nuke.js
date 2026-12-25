#!/usr/bin/env node
import { get, objOf, pipe, switchCase, tap, tryCatch } from "riocuru";
import { GcAwsNuke } from "./GcAwsNuke.js";

pipe(
  process.argv,
  objOf("argv"),
  tryCatch(
    pipe(
      GcAwsNuke,
      switchCase(
        get("error"),
        pipe(
          get("error.message"),
          tap.if(Boolean, (message) => console.error(message)),
          () => -1
        ),
        0
      )
    ),
    pipe(
      tap((error) => {
        console.error("error");
        console.error(error);
      }),
      () => -2
    )
  )
);
