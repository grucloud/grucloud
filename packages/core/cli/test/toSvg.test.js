import { describe, it } from "node:test";
import assert from "assert";
import { pipe, tap } from "riocuru";
import path from "path";
import { readFile } from "node:fs/promises";
import { renderSvg } from "@knowvah/dot-engine";
import { dotToSvg, mindmapToSvg } from "../toSvg.js";
process.env.GV_FONT_QUIET = "1";

const readWithEncoding = (encoding) => (file) => readFile(file, encoding);

const dot = `
  digraph {
    a -> b;
    b -> c;
    a -> c;
  }
`;

describe("toSvg", function () {
  it("renderSvg", function () {
    const svg = renderSvg(dot, "dot");
    //console.log(svg);
    assert(svg.startsWith("<?xml"));
  });
  it("dotToSvg", function () {
    return pipe(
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
  it("mindmapToSvg", function () {
    const workingDirectory = path.resolve(
      process.cwd(),
      "cli",
      "test",
      "fixtures"
    );
    return pipe(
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
