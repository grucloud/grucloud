import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";

hljs.registerLanguage("javascript", javascript);

// A file of code, with its name above
export default function ({ bau, css }) {
  const { figure, figcaption, pre } = bau.tags;

  const className = css`
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 0.75rem;
    background-color: #1f2735;
    color: #c9d1d9;
    & figcaption {
      padding: 0.7rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #b7c4dd;
      background-color: #293344;
    }
    & pre {
      flex: 1;
      margin: 0;
      padding: 1rem 1.25rem;
      overflow-x: auto;
      background-color: transparent;
      font: 0.84rem/1.55 ui-monospace, SFMono-Regular, Menlo, Consolas,
        monospace;
    }
  `;

  const CodeBlock = ({ title, code }) =>
    figure(
      { class: className },
      figcaption(title),
      pre({
        class: "hljs",
        tabindex: 0,
        "aria-label": title,
        bauCreated: ({ element }) => {
          element.innerHTML = hljs.highlight(code.trim(), {
            language: "javascript",
          }).value;
        },
      })
    );

  return { CodeBlock };
}
