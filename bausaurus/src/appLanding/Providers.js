const providers = [
  {
    name: "AWS",
    logo: "/aws.svg",
    href: "docs/Providers/AWS/AwsGettingStarted",
  },
  {
    name: "Microsoft Azure",
    logo: "/azure.svg",
    href: "docs/Providers/Azure/AzureGettingStarted",
  },
  {
    name: "Google Cloud",
    logo: "/gcp.svg",
    href: "docs/Providers/Google/GoogleGettingStarted",
  },
  {
    name: "Kubernetes",
    logo: "/k8s.svg",
    href: "docs/Providers/Kubernetes/K8sGettingStarted",
  },
];

export default function (context) {
  const { bau, css, config } = context;
  const { section, h2, ul, li, a, img, span } = bau.tags;

  const className = css`
    & ul {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1.25rem;
      margin-top: 2rem;
      padding: 0;
      list-style: none;
    }
    & a {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 1.75rem;
      height: 100%;
      padding: 2.25rem 1.25rem 1.25rem;
      border: 1px solid var(--line);
      border-radius: 0.75rem;
      text-align: center;
      text-decoration: none;
      font-weight: 600;
      color: var(--brand);
      transition: border-color 0.15s, background-color 0.15s;
      &:hover {
        border-color: var(--brand);
        background-color: var(--sky);
      }
    }
    & img {
      width: 100%;
      max-width: 11.5rem;
      height: 3.25rem;
      object-fit: contain;
    }
    @media (max-width: 900px) {
      & ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem;
      }
      & a {
        padding: 1.5rem 0.9rem 1rem;
      }
    }
  `;

  const Provider = ({ name, logo, href }) =>
    li(
      a(
        { href: `${config.base}${href}` },
        img({ src: logo, alt: "", width: 184, height: 52 }),
        span(`Start with ${name}`)
      )
    );

  function Providers() {
    return section(
      { id: "providers", class: className },
      h2("Choose your cloud"),
      ul(providers.map(Provider))
    );
  }

  return { Providers };
}
