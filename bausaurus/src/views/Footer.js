const footerLinks = [
  {
    title: "Community",
    items: [
      {
        label: "GitHub",
        href: "https://github.com/grucloud/grucloud",
      },
      {
        label: "Twitter",
        href: "https://twitter.com/grucloud_iac",
      },
      {
        label: "YouTube",
        href: "https://www.youtube.com/channel/UC9gB2acQaqKFkZaZ5q4QfJQ",
      },
    ],
  },
  {
    title: "Documentation",
    items: [
      {
        label: "AWS",
        href: "/docs/Providers/AWS/AwsGettingStarted",
      },
      {
        label: "Google Cloud",
        href: "/docs/Providers/Google/GoogleGettingStarted",
      },
      {
        label: "Microsoft Azure",
        href: "/docs/Providers/Azure/AzureGettingStarted",
      },
      {
        label: "Kubernetes",
        href: "/docs/Providers/Kubernetes/K8sGettingStarted",
      },
    ],
  },
];

const isExternal = (href) => href.startsWith("http");

export default function ({ bau, css }) {
  const { h2, footer, div, img, p, a, ul, li } = bau.tags;

  const className = css`
    grid-area: footer;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2rem 4rem;
    padding: 2.5rem max(1rem, 5vw, (100% - 1240px) / 2);
    color: var(--font-color-secondary);
    & h2 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      color: var(--font-color);
    }
    & ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    & li {
      padding: 0.25rem 0;
    }
    & a {
      text-decoration: none;
      color: inherit;
      &:hover {
        color: var(--color-primary);
        text-decoration: underline;
      }
    }
    & .about p {
      margin: 0.35rem 0 0;
    }
    & .links {
      display: flex;
      flex-wrap: wrap;
      gap: 2rem clamp(2.5rem, 7vw, 6rem);
    }
  `;

  const Link = ({ label, href }) =>
    a(
      {
        href,
        ...(isExternal(href) && {
          target: "_blank",
          rel: "noopener noreferrer",
        }),
      },
      label
    );

  const Links = ({ title, items }) =>
    div(h2(title), ul(items.map((item) => li(Link(item)))));

  function Footer() {
    return footer(
      { class: className },
      div(
        { class: "about" },
        img({ src: "/grucloud.svg", alt: "", width: 40, height: 40 }),
        p(`Copyright © ${new Date().getFullYear()} GruCloud`),
        p(
          Link({
            label: "Privacy Policy",
            href: "https://www.freeprivacypolicy.com/live/ada70892-c887-4a1d-8d0e-29801fe215b2",
          })
        )
      ),
      div({ class: "links" }, footerLinks.map(Links))
    );
  }

  return { Footer };
}
