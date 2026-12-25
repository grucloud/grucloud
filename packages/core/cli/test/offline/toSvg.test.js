import { describe, it } from "node:test";
import assert from "assert";
import { pipe, tap } from "riocuru";
import path from "path";
import { readFile } from "node:fs/promises";
import { graphToSvg, mindmapToSvg } from "../../toSvg.js";

const readWithEncoding = (encoding) => (file) => readFile(file, encoding);

const graph = {
  title: "Project test",
  frames: [
    {
      title: "Provider aws",
      frames: [
        {
          title: "",
          boxes: [
            { id: "a", type: "EC2::Subnet", name: "a" },
            { id: "b", type: "EC2::Vpc", name: "b" },
          ],
        },
      ],
    },
  ],
  arrows: [{ from: "a", to: "b" }],
};

describe("toSvg", function () {
  it("graphToSvg", function () {
    return pipe(
      () => graph,
      graphToSvg({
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
