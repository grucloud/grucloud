import assert from "assert";
import { pipe, tap } from "riocuru";
import path from "path";
import fse from "fs-extra";
import { renderSvg } from "@knowvah/dot-engine";
import { dotToSvg, mindmapToSvg } from "../toSvg.js";
process.env.GV_FONT_QUIET = "1";

const readWithEncoding = (encoding) => (file) => fse.readFile(file, encoding);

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
    pipe(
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
      })
    )();
  });
  it("mindmapToSvg", async function () {
    const workingDirectory = path.resolve(
      process.cwd(),
      "cli",
      "test",
      "fixtures"
    );
    await pipe(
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
      () => path.resolve(workingDirectory, "mindmap-test.svg"),
      readWithEncoding("utf8"),
      tap((svg) => {
        assert(svg.includes("<svg"));
      })
    )();
  });
});
