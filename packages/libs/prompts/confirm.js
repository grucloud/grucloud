import { styleText } from "node:util";
import { assign, eq, get, identity, pipe, set, switchCase } from "riocuru";

// A question answered by yes or no

const ANSWERS = { y: true, n: false };

const submitValue = (value) =>
  assign({ value: () => value, status: () => "submitted" });

export const confirm = {
  init: ({ initial = false }) => ({ value: initial }),
  actions: {
    submit: () => set("status", "submitted"),
    type: (text) =>
      pipe(
        ANSWERS,
        get([text.toLowerCase()]),
        switchCase(eq(undefined), () => identity, submitValue)
      ),
  },
  toAnswer: get("value"),
  render: pipe(
    get("value"),
    switchCase(identity, "(Y/n)", "(y/N)"),
    (hint) => ({ before: styleText("gray", hint) })
  ),
  summarize: switchCase(get("value"), "yes", "no"),
};
