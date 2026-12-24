import codeBlock from "./codeBlock.js";

const code = `
export const createResources = () => [
  {
    type: "Vpc",
    group: "EC2",
    name: "vpc",
    properties: ({}) => ({
      CidrBlock: "10.1.0.0/16",
    }),
  },
  {
    type: "Subnet",
    group: "EC2",
    name: "subnet",
    dependencies: ({}) => ({
      vpc: "vpc",
    }),
  },
  // Instance, Volume, InternetGateway …
];
`;

// The infrastructure on a side, its code on the other one, and the commands
// to go from one to the other
export default function (context) {
  const { bau, css } = context;
  const { div, figure, figcaption, code: codeTag, span } = bau.tags;
  const { svg, g, rect, circle, path, text } = bau.tagsNS(
    "http://www.w3.org/2000/svg"
  );
  const { CodeBlock } = codeBlock(context);

  const className = css`
    display: grid;
    grid-template-columns: minmax(0, 1fr) 9.5rem minmax(0, 1fr);
    & .cloud {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--line);
      border-radius: 0.75rem;
      background-color: #fff;
      color: var(--ink);
      & figcaption {
        padding: 0.7rem 1.25rem;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--ink-soft);
        background-color: var(--sky);
      }
      & svg {
        flex: 1;
        display: block;
        width: 100%;
        height: auto;
        padding: 0.75rem;
        font-family: var(--font-family);
      }
    }
    & .ways {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 2.5rem;
      padding: 0 0.75rem;
    }
    & .way {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.35rem;
      text-align: center;
      & code {
        font-size: 1rem;
        font-weight: 700;
      }
      & span {
        font-size: 0.875rem;
        line-height: 1.3;
        color: var(--ink-soft);
      }
      & svg {
        width: 100%;
        height: 1.5rem;
      }
      &.back svg {
        transform: scaleX(-1);
      }
    }
    @media (max-width: 900px) {
      grid-template-columns: minmax(0, 1fr);
      & .ways {
        flex-direction: row;
        gap: 1rem;
        padding: 1.25rem 0;
      }
      & .way {
        flex: 1;
        & svg {
          width: 4rem;
          transform: rotate(90deg);
          margin: 1rem 0;
        }
        &.back svg {
          transform: rotate(-90deg);
        }
      }
    }
  `;

  const Arrow = () =>
    svg(
      { viewBox: "0 0 128 24", "aria-hidden": "true" },
      path({
        d: "M4 12H120M110 3l11 9-11 9",
        fill: "none",
        stroke: "#2f5fbf",
        "stroke-width": 3,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    );

  const Way = ({ command, title, isBack }) =>
    div(
      { class: ["way", isBack && "back"] },
      codeTag(command),
      Arrow(),
      span(title)
    );

  const Label = ({ x, y, title, detail, fill = "#1f2937" }) =>
    g(
      text({ x, y, fill, "font-size": 16, "font-weight": 700 }, title),
      detail &&
        text({ x, y: y + 20, fill, "font-size": 15, opacity: 0.75 }, detail)
    );

  const Cloud = () =>
    svg(
      {
        viewBox: "0 -14 480 386",
        role: "img",
        "aria-label":
          "An EC2 instance with a volume, in the subnet of a VPC, behind an internet gateway",
      },
      // The internet
      path({
        d: "M190 56a24 24 0 0 1 3-47 34 34 0 0 1 63-3 26 26 0 0 1 32 26 14 14 0 0 1-4 24Z",
        fill: "#dbe6f7",
      }),
      text(
        {
          x: 238,
          y: 44,
          fill: "#1f2937",
          "font-size": 15,
          "font-weight": 600,
          "text-anchor": "middle",
        },
        "Internet"
      ),
      path({ d: "M238 56V96", stroke: "#7f93b5", "stroke-width": 3 }),
      // The VPC
      rect({
        x: 8,
        y: 114,
        width: 464,
        height: 250,
        rx: 14,
        fill: "#f8fafc",
        stroke: "#8aa4d6",
        "stroke-width": 3,
      }),
      Label({ x: 28, y: 146, title: "Vpc", detail: "10.1.0.0/16" }),
      // The gateway, on the edge of the VPC
      path({ d: "M238 130V214", stroke: "#7f93b5", "stroke-width": 3 }),
      circle({
        cx: 238,
        cy: 114,
        r: 19,
        fill: "#7d6bb5",
      }),
      path({
        d: "M238 104v20M231 111l7-7 7 7M231 117l7 7 7-7",
        fill: "none",
        stroke: "#fff",
        "stroke-width": 2.5,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      }),
      Label({ x: 268, y: 146, title: "InternetGateway" }),
      // The subnet
      rect({
        x: 28,
        y: 190,
        width: 424,
        height: 156,
        rx: 10,
        fill: "#eef7f1",
        stroke: "#6fae8c",
        "stroke-width": 2,
        "stroke-dasharray": "7 5",
      }),
      Label({ x: 46, y: 218, title: "Subnet" }),
      path({ d: "M238 188V262", stroke: "#7f93b5", "stroke-width": 3 }),
      path({ d: "M280 292H338", stroke: "#7f93b5", "stroke-width": 3 }),
      // The instance
      rect({ x: 128, y: 246, width: 166, height: 84, rx: 9, fill: "#f6c690" }),
      rect({ x: 143, y: 264, width: 48, height: 13, rx: 3, fill: "#fff" }),
      rect({ x: 143, y: 282, width: 48, height: 13, rx: 3, fill: "#fff" }),
      rect({ x: 143, y: 300, width: 48, height: 13, rx: 3, fill: "#fff" }),
      circle({ cx: 183, cy: 270.5, r: 3, fill: "#6fae8c" }),
      circle({ cx: 183, cy: 288.5, r: 3, fill: "#6fae8c" }),
      circle({ cx: 183, cy: 306.5, r: 3, fill: "#6fae8c" }),
      Label({ x: 204, y: 284, title: "Instance", detail: "t2.micro" }),
      // The volume
      path({
        d: "M338 262v58a48 14 0 0 0 96 0v-58",
        fill: "#5f86cc",
      }),
      path({
        d: "M338 262a48 14 0 0 0 96 0a48 14 0 0 0-96 0",
        fill: "#a9c1ea",
      }),
      text(
        {
          x: 386,
          y: 306,
          fill: "#fff",
          "font-size": 16,
          "font-weight": 700,
          "text-anchor": "middle",
        },
        "Volume"
      )
    );

  function Bidirectional() {
    return div(
      { class: className },
      figure(
        { class: "cloud" },
        figcaption("Your live infrastructure"),
        Cloud()
      ),
      div(
        { class: "ways" },
        Way({ command: "gc gencode", title: "writes the code" }),
        Way({ command: "gc apply", title: "deploys it", isBack: true })
      ),
      CodeBlock({ title: "resources.js", code })
    );
  }

  return { Bidirectional };
}
