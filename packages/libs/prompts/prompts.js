import assert from "node:assert";
import { assign, eq, get, pipe, switchCase, tap } from "riocuru";
import { confirm } from "./confirm.js";
import { multiselect, select } from "./select.js";
import { runPrompt } from "./terminal.js";
import { password, text } from "./text.js";

const PROMPTS = { confirm, multiselect, password, select, text };

const injected = { answers: undefined };

// The next questions get these answers, without a terminal. After the last one, they get their initial value.
export const injectAnswers = (answers) => {
  injected.answers = [...(injected.answers ?? []), ...answers];
};

const nextInjected = ({ initial }) => injected.answers.shift() ?? initial;

const ask = (question) =>
  pipe(
    question,
    runPrompt,
    switchCase(
      eq(get("status"), "submitted"),
      question.prompt.toAnswer,
      undefined
    )
  );

// prompt({ type, message, ...options }) => the promise of the answer, or of undefined when the question is cancelled
export const prompt = ({
  type,
  stdin = process.stdin,
  stdout = process.stdout,
  ...question
}) =>
  pipe(
    { ...question, stdin, stdout },
    assign({ prompt: () => PROMPTS[type] }),
    tap(({ prompt, message }) => {
      assert(prompt, `no prompt of type ${type}`);
      assert(message, "a question needs a message");
    }),
    switchCase(() => injected.answers, nextInjected, ask)
  );
