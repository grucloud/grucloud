import { App } from "./src/appDoc/App.js";

export default ({ rootDir }) => {
  return {
    docApp: App,
    // bausaurus does not read a hash with a "-", which the default characters have
    viteConfig: {
      build: { rollupOptions: { output: { hashCharacters: "hex" } } },
    },
    site: {
      rootDir,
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
