// The global styles reset the margin and the padding of every element.
// Give them back to the content of the documentation pages.
// The selectors have the weight of an element: more than the reset, and no more
// than the styles of the theme.
// The footer of the theme stops before the table of contents: use the full width.
// The theme always has three columns: on a phone, only keep one, with the
// navigation under the content.
export const createArticleStyle = ({ createGlobalStyles }) => {
  createGlobalStyles`
    :where(#main-content) {
      line-height: 1.65;
      overflow-wrap: break-word;
      padding-bottom: 1.5rem;
    }
    :where(#main-content) :is(p, ul, ol, pre, table, iframe) {
      margin-bottom: 1rem;
    }
    :where(#main-content) :is(h1, h2, h3, h4) {
      margin-top: 2rem;
      margin-bottom: 0.75rem;
      line-height: 1.25;
    }
    :where(#main-content) :is(h3, h4) {
      margin-top: 1.5rem;
      margin-bottom: 0.5rem;
    }
    :where(#main-content) > :first-child {
      margin-top: 0.5rem;
    }
    :where(#main-content) table {
      overflow-x: auto;
    }
    :where(#main-content) :is(ul, ol) {
      padding-left: 1.5rem;
    }
    :where(#main-content) ul {
      list-style: disc;
    }
    :where(#main-content) ol {
      list-style: decimal;
    }
    :where(#main-content) li {
      margin-bottom: 0.35rem;
    }
    :where(#main-content) :is(li > p, li > ul, li > ol) {
      margin-bottom: 0.35rem;
    }
    .tableOfContent a {
      overflow-wrap: anywhere;
    }
    :has(> #main-content) {
      grid-template-areas:
        "header header header"
        "navbar breadcrumbs toc"
        "navbar main toc"
        "navbar paginationnav toc"
        "footer footer footer";
    }
    @media (max-width: 800px) {
      :where(#main-content) table {
        --table-cell-padding: 0.35rem;
      }
      :has(> #main-content) {
        grid-template-columns: minmax(0, 1fr);
        grid-template-rows: auto;
        grid-template-areas:
          "header"
          "breadcrumbs"
          "main"
          "paginationnav"
          "navbar"
          "footer";
        & > .tableOfContent {
          display: none;
        }
        & > nav > ul {
          flex-wrap: wrap;
        }
        & > #main-content,
        & > nav {
          padding-left: 1rem;
          padding-right: 1rem;
        }
      }
    }
  `;
};
