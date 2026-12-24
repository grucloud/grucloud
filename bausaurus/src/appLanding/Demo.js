export default function ({ bau, css }) {
  const { section, div, h2, p, a } = bau.tags;

  const className = css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem 3rem;
    &:is(main > section) {
      padding-top: clamp(2.25rem, 4vw, 3.25rem);
      padding-bottom: clamp(2.25rem, 4vw, 3.25rem);
    }
    & a {
      display: inline-flex;
      align-items: center;
      min-height: 3rem;
      padding: 0 1.4rem;
      border-radius: 0.5rem;
      background-color: var(--brand);
      font-weight: 600;
      text-decoration: none;
      color: #fff;
      &:hover {
        background-color: var(--brand-deep);
      }
    }
  `;

  function Demo() {
    return section(
      { class: className },
      div(
        h2("Book a demo"),
        p("Write to us, and we will show you GruCloud in person.")
      ),
      a(
        { href: "mailto:hello@grucloud.com?subject=Demo request" },
        "hello@grucloud.com"
      )
    );
  }

  return { Demo };
}
