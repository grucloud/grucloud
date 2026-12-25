import header from "../views/Header.js";
import footer from "../views/Footer.js";
import landingPage from "./LandingPage.js";

export default function (context) {
  const { bau, css } = context;
  const { div } = bau.tags;

  const { Header } = header(context);
  const { Footer } = footer(context);
  const { Main: LandingPage } = landingPage(context);

  const className = css`
    --gutter: max(1rem, 5vw, (100% - 1240px) / 2);
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    > footer {
      border-top: 1px solid var(--color-border-subtle, #dfe4ea);
    }
    > header {
      padding: 0 calc(var(--gutter) - 0.5rem);
    }
    & main {
      flex: 1;
    }
  `;

  function Layout() {
    return div({ class: className }, Header(), LandingPage(), Footer());
  }

  return { Layout };
}
