const groups = [
  {
    title: "Works with what you have",
    items: [
      "Generates the code from live infrastructures.",
      "Deploys, lists and destroys resources on several clouds.",
      "Stateless: there is no state file, the live infrastructure is the source of truth.",
      "Infrastructures can be shared and composed.",
    ],
  },
  {
    title: "Saves time and money",
    items: [
      "No infrastructure to code by hand.",
      "Destroy the resources you don't use, and deploy them again when you need them.",
      "Deployments are predictable: you see the plan first.",
      "One stage for production, others for tests.",
    ],
  },
  {
    title: "It is only JavaScript",
    items: [
      "A real programming language, not YAML or yet another language to learn.",
      "New resources and new providers are easy to add.",
      "Robust when the API of a cloud provider fails.",
      "Open source.",
    ],
  },
];

export default function ({ bau, css, config }) {
  const { section, div, h2, h3, p, a, ul, li } = bau.tags;

  const className = css`
    background-color: var(--sky);
    & .groups {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 2.5rem clamp(1.5rem, 4vw, 3.5rem);
      margin-top: 2.25rem;
    }
    & h3 {
      font-size: 1.3rem;
      line-height: 1.25;
    }
    & ul {
      margin-top: 0.75rem;
      padding: 0;
      list-style: none;
    }
    & li {
      padding: 0.75rem 0;
      border-top: 1px solid var(--line);
      color: var(--ink-soft);
    }
    & .compare {
      margin-top: 1.75rem;
      & a {
        font-weight: 600;
        color: var(--brand-deep);
        text-underline-offset: 0.25em;
      }
    }
    @media (max-width: 800px) {
      & .groups {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  const Group = ({ title, items }) =>
    div(h3(title), ul(items.map((item) => li(item))));

  function Features() {
    return section(
      { class: className },
      h2("Why GruCloud"),
      div({ class: "groups" }, groups.map(Group)),
      p(
        { class: "compare" },
        a(
          { href: `${config.base}docs/GruCloudComparison` },
          "Compare it with Terraform and the AWS CDK"
        )
      )
    );
  }

  return { Features };
}
