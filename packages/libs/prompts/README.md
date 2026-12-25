# @grucloud/prompts

Ask questions in the terminal, written with [riocuru](https://www.npmjs.com/package/riocuru).

`prompt(question)` returns the promise of the answer, or of `undefined` when the question is cancelled with Escape, Ctrl+C or Ctrl+D.

```js
import { pipe } from "riocuru";
import { prompt } from "@grucloud/prompts";

pipe(
  {
    type: "select",
    message: "Select a region",
    choices: [
      { title: "us-east-1", description: "Virginia", value: "us-east-1" },
      { title: "eu-west-2", description: "London", value: "eu-west-2" },
    ],
    initial: 1,
  },
  prompt,
  console.log
);
// ? Select a region › Type to filter. Return to submit.
//     us-east-1 - Virginia
// ❯   eu-west-2 - London
```

| Type          | Answer                          | Options                               |
| ------------- | ------------------------------- | ------------------------------------- |
| `confirm`     | a boolean, from `y`, `n`, Enter | `initial`                             |
| `text`        | a text                          | `initial`, `validate`                 |
| `password`    | a text, shown as `*`            | `initial`, `validate`                 |
| `select`      | the value of a choice           | `choices`, `initial`, `limit`, `hint` |
| `multiselect` | the values of the choices       | `choices`, `initial`, `limit`, `hint` |

- `validate(text)` returns `true`, or the error to show.
- `initial` is the position of the active choice in a list, and the default answer elsewhere. Tab copies it into a text to edit it.
- A choice is `{ title, value, description }`. With `multiselect`, `selected: true` selects it from the start.
- In a list, typing filters the titles. `limit` is the number of visible choices, 10 by default, or fewer when the terminal is too small.

## Tests

`injectAnswers([answer])` gives the answers of the next questions, without a terminal. When there are none left, a question gets its `initial` value.
