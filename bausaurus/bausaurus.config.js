import { App } from "./src/appDoc/App.js";

export default ({ rootDir }) => {
  return {
    docApp: App,
    site: {
      rootDir,
      hostname: "https://www.grucloud.com",
      favicon: "/grucloud.svg",
      baseDoc: "docs/",
      //base: "/docs/",
      outDir: "dist/docs",
      srcDir: "docs",
      title: "GruCloud",
      description: "Infrastructure as Code",
      keywords: ["iac"],
      lang: "en",
    },
  };
};
