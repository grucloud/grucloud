const assert = require("assert");
const path = require("path");
const shell = require("shelljs");
const fse = require("fs-extra");

const { pipe, tap } = require("rubico");
const { unless } = require("rubico/x");
const { render } = require("@grucloud/mindmap");
process.env.GV_FONT_QUIET = "1";
const { renderSvg } = require("@knowvah/dot-engine");
const logger = require("../logger")({ prefix: "dot2Svg" });

exports.dotToSvg = ({
  commandOptions: { svgFile = "diagram.svg" },
  programOptions: { workingDirectory = process.cwd(), noOpen = false },
}) =>
  pipe([
    tap((content) => {
      assert(content);
    }),
    (content) => renderSvg(content, "dot"),
    tap((svg) => {
      assert(svg);
    }),
    tap((svg) =>
      pipe([
        () => path.resolve(workingDirectory, svgFile),
        (fileResolved) =>
          pipe([
            () => fse.outputFile(fileResolved, svg),
            unless(
              () => noOpen,
              () => {
                shell.exec(`open ${fileResolved}`, {
                  silent: true,
                });
              }
            ),
          ])(),
      ])()
    ),
  ]);

exports.mindmapToSvg =
  ({
    commandOptions: { svgFile = "resources-mindmap.svg" },
    programOptions: { workingDirectory = process.cwd(), noOpen = false },
  }) =>
  (puml) =>
    pipe([
      tap(() => {
        assert(puml);
      }),
      () => path.resolve(workingDirectory, svgFile),
      (svgFileFull) =>
        pipe([
          () => puml,
          render(),
          (svg) => fse.outputFile(svgFileFull, svg),
          unless(
            () => noOpen,
            () => {
              shell.exec(`open ${svgFileFull}`, {
                silent: true,
              });
            }
          ),
          tap(() => {
            console.log(`Resource tree written to: ${svgFileFull}`);
          }),
        ])(),
    ])();
