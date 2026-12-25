import hero from "./Hero.js";
import providers from "./Providers.js";
import commands from "./Commands.js";
import diagrams from "./Diagrams.js";
import features from "./Features.js";
import demo from "./Demo.js";

export default function (context) {
  const { bau, css } = context;
  const { main } = bau.tags;

  const { Hero } = hero(context);
  const { Providers } = providers(context);
  const { Commands } = commands(context);
  const { Diagrams } = diagrams(context);
  const { Features } = features(context);
  const { Demo } = demo(context);

  // What the sections share: a band over the whole width, with its content in
  // the middle
  const className = css`
    --brand: #2f5fbf;
    --brand-deep: #264e9e;
    --sky: #f6f8fa;
    --ink: #1f2937;
    --ink-soft: #526072;
    --line: #dfe4ea;
    color: var(--ink);
    line-height: 1.55;
    & * {
      box-sizing: border-box;
      min-width: 0;
    }
    > section {
      padding: clamp(3rem, 6vw, 5.5rem) var(--gutter);
      scroll-margin-top: 3.5rem;
    }
    & :where(h1, h2, h3, p, ul, dl, dd, figure) {
      margin: 0;
    }
    & h2 {
      font-size: clamp(1.75rem, 3.4vw, 2.5rem);
      line-height: 1.1;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    & h2 + p {
      margin-top: 0.9rem;
      max-width: 62ch;
      font-size: 1.1rem;
      color: var(--ink-soft);
    }
    & code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.92em;
    }
    & a:focus-visible {
      outline: 3px solid var(--brand);
      outline-offset: 3px;
    }
  `;

  function Main() {
    return main(
      { class: className },
      Hero(),
      Providers(),
      Commands(),
      Diagrams(),
      Features(),
      Demo()
    );
  }

  return { Main };
}
