#!/usr/bin/env node
import { get, objOf, pipe, tap, tryCatch, when } from "riocuru";
import { GcAwsNuke } from "./GcAwsNuke.js";

const setExitCode = (code) =>
  tap(() => {
    process.exitCode = code;
  });

pipe(
  process.argv,
  objOf("argv"),
  tryCatch(
    pipe(
      GcAwsNuke,
      when(
        get("error"),
        pipe(
          get("error.message"),
          tap.if(Boolean, (message) => console.error(message)),
          setExitCode(1)
        )
      )
    ),
    pipe(
      tap((error) => {
        console.error("error");
        console.error(error);
      }),
      setExitCode(2)
    )
  )
);
