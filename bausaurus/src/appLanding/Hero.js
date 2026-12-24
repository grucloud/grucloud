import bidirectional from "./Bidirectional.js";
import linkButton from "./linkButton.js";

export default function (context) {
  const { bau, css, config } = context;
  const { section, div, h1, p } = bau.tags;
  const { Bidirectional } = bidirectional(context);
  const { LinkButton } = linkButton(context);

  const className = css`
    &:is(main > section) {
      padding-top: clamp(2.25rem, 4vw, 3.5rem);
      padding-bottom: clamp(1rem, 2vw, 1.5rem);
    }
    & h1 {
      font-size: clamp(2.3rem, 5.4vw, 4rem);
      font-weight: 800;
      line-height: 1.02;
      letter-spacing: -0.035em;
      text-wrap: balance;
    }
    & .intro {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: 1.5rem 3rem;
      margin: 1.1rem 0 clamp(1.75rem, 3.5vw, 2.75rem);
      & p {
        max-width: 56ch;
        font-size: clamp(1.1rem, 1.6vw, 1.3rem);
        line-height: 1.45;
        color: var(--ink-soft);
      }
    }
    & .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    @media (max-width: 900px) {
      & .intro {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  function Hero() {
    return section(
      { class: className },
      h1("Infrastructure as Generated Code"),
      div(
        { class: "intro" },
        p(
          "GruCloud works both ways: it writes the JavaScript code of the infrastructure you already have, then deploys it from that code."
        ),
        div(
          { class: "actions" },
          LinkButton({ href: "#providers", isMain: true }, "Get started"),
          LinkButton(
            { href: `${config.base}docs/Introduction` },
            "Read the documentation"
          )
        )
      ),
      Bidirectional()
    );
  }

  return { Hero };
}
