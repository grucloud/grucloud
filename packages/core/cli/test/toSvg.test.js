const assert = require("assert");
const { pipe, tap, tryCatch } = require("rubico");
const path = require("path");
const fse = require("fs-extra");

process.env.GV_FONT_QUIET = "1";
const { renderSvg } = require("@knowvah/dot-engine");

const { dotToSvg, mindmapToSvg } = require("../toSvg");

const dot = `
  digraph {
    a -> b;
    b -> c;
    a -> c;
  }
`;

describe("toSvg", function () {
  before(async function () {});
  it("renderSvg", async function () {
    const svg = renderSvg(dot, "dot");
    //console.log(svg);
    assert(svg.startsWith("<?xml"));
  });
  it("dotToSvg", async function () {
    pipe([
      () => dot,
      dotToSvg({
        commandOptions: { svgFile: "diagram-test.svg" },
        programOptions: {
          workingDirectory: path.resolve(
            process.cwd(),
            "cli",
            "test",
            "fixtures"
          ),
          noOpen: true,
        },
      }),
      tap((svg) => {
        assert(svg);
        assert(svg.startsWith("<?xml"));
      }),
    ])();
  });
  it("mindmapToSvg", async function () {
    const workingDirectory = path.resolve(
      process.cwd(),
      "cli",
      "test",
      "fixtures"
    );
    await pipe([
      () => `@startmindmap
title Resources for project test
skinparam monochrome true
+ Infra
++ aws
+++ EC2::Instance (1)
@endmindmap`,
      mindmapToSvg({
        commandOptions: { svgFile: "mindmap-test.svg" },
        programOptions: { workingDirectory, noOpen: true },
      }),
      tap(() => {
        const svgFile = path.resolve(workingDirectory, "mindmap-test.svg");
        assert(fse.readFileSync(svgFile, "utf8").includes("<svg"));
      }),
    ])();
  });
});
