// The links which look like buttons
export default function ({ bau, css }) {
  const { a } = bau.tags;

  const className = css`
    display: inline-flex;
    align-items: center;
    min-height: 3rem;
    padding: 0 1.4rem;
    border: 1px solid var(--line);
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    color: var(--brand-deep);
    transition: background-color 0.15s, color 0.15s;
    &:hover {
      background-color: var(--sky);
    }
    &.main {
      border-color: var(--brand);
      background-color: var(--brand);
      color: #fff;
      &:hover {
        background-color: var(--brand-deep);
      }
    }
  `;

  const LinkButton = ({ href, isMain }, text) =>
    a({ href, class: [className, isMain && "main"] }, text);

  return { LinkButton };
}
