import codeBlock from "./codeBlock.js";

const commands = [
  {
    command: "gc new",
    page: "New",
    description: "Creates an empty project.",
  },
  {
    command: "gc init",
    page: "Init",
    description: "Prepares the provider: its command line and its credentials.",
  },
  {
    command: "gc gencode",
    page: "GenCode",
    description: "Reads the live infrastructure and writes resources.js.",
  },
  {
    command: "gc apply",
    page: "Apply",
    description: "Shows the plan, asks for a confirmation, then deploys.",
  },
  {
    command: "gc destroy",
    page: "Destroy",
    description: "Removes the resources which were deployed.",
  },
];

const code = `
export const createResources = () => [
  {
    type: "Instance",
    group: "compute",
    properties: ({}) => ({
      name: "web-server",
      machineType: "e2-micro",
      metadata: {
        items: [
          {
            key: "enable-oslogin",
            value: "True",
          },
        ],
      },
    }),
  },
];
`;

export default function (context) {
  const { bau, css, config } = context;
  const { section, div, h2, p, a, code: codeTag, dl, dt, dd } = bau.tags;
  const { CodeBlock } = codeBlock(context);

  const className = css`
    background-color: var(--sky);
    & .columns {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
      gap: 2rem clamp(2rem, 5vw, 4.5rem);
    }
    & dl {
      margin-top: 1.75rem;
      > div {
        display: grid;
        grid-template-columns: 8.5rem minmax(0, 1fr);
        gap: 1rem;
        padding: 0.8rem 0;
        border-top: 1px solid var(--line);
      }
    }
    & a {
      font-weight: 700;
      color: var(--brand-deep);
      text-underline-offset: 0.25em;
    }
    & .all {
      padding-top: 1rem;
      border-top: 1px solid var(--line);
    }
    @media (max-width: 900px) {
      & .columns {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    @media (max-width: 480px) {
      & dl > div {
        grid-template-columns: minmax(0, 1fr);
        gap: 0.15rem;
      }
    }
  `;

  const Command = ({ command, page, description }) =>
    div(
      dt(a({ href: `${config.base}docs/CLI/${page}` }, codeTag(command))),
      dd(description)
    );

  function Commands() {
    return section(
      { class: className },
      div(
        { class: "columns" },
        div(
          h2("Stop writing infrastructure code by hand"),
          p(
            "It takes time and expertise. Create the resources the way you like, and let ",
            codeTag("gc"),
            ", the GruCloud command line, write the code."
          ),
          dl(commands.map(Command)),
          p(
            { class: "all" },
            a({ href: `${config.base}docs/CLI/gc` }, "All the commands")
          )
        ),
        CodeBlock({ title: "resources.js of a Google Cloud instance", code })
      )
    );
  }

  return { Commands };
}
