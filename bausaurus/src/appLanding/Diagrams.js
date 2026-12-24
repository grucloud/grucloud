export default function (context) {
  const { bau, css } = context;
  const { section, div, h2, p, a, code, figure, figcaption, img } = bau.tags;

  const className = css`
    & .diagrams {
      display: grid;
      grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr);
      gap: 1.25rem;
      margin-top: 2rem;
    }
    & figure {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 0.75rem;
    }
    & figure > a {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      background-color: #fafafa;
    }
    & .mindmap > a {
      background-color: #fff;
    }
    & img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 34rem;
      object-fit: contain;
    }
    & figcaption {
      padding: 0.9rem 1.25rem;
      border-top: 1px solid var(--line);
      color: var(--ink-soft);
      & code {
        font-weight: 700;
        color: var(--ink);
      }
    }
    @media (max-width: 900px) {
      & .diagrams {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `;

  const Diagram = ({ src, alt, command, description, ...props }) =>
    figure(
      props,
      a(
        { href: src, title: "Open the full size" },
        img({ src, alt, loading: "lazy" })
      ),
      figcaption(code(command), ` ${description}`)
    );

  function Diagrams() {
    return section(
      { class: className },
      h2("See what you are about to deploy"),
      p(
        "GruCloud draws the resources of your project. Here is an EC2 instance in its own VPC."
      ),
      div(
        { class: "diagrams" },
        Diagram({
          src: "/ec2-vpc-graph.svg",
          alt: "The graph of the resources: the instance depends on its subnet, security group, key pair and volume, which depend on the VPC",
          command: "gc graph",
          description: "shows how the resources depend on each other.",
        }),
        Diagram({
          class: "mindmap",
          src: "/ec2-vpc-mindmap.svg",
          alt: "The mind map of the resources, by type",
          command: "gc tree",
          description: "counts them by type.",
        })
      )
    );
  }

  return { Diagrams };
}
