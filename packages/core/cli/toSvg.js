import assert from "assert";
import path from "path";
import shell from "shelljs";
import fse from "fs-extra";
import { pipe, tap, unless } from "riocuru";
import { render } from "@grucloud/mindmap";
import { renderSvg } from "@knowvah/dot-engine";
import createLogger from "../logger.js";
process.env.GV_FONT_QUIET = "1";
const logger = createLogger({ prefix: "dot2Svg" });

const renderSvgFormat = (format) => (content) => renderSvg(content, format);
const outputToFile = (file) => (content) => fse.outputFile(file, content);

export const dotToSvg = ({
  commandOptions: { svgFile = "diagram.svg" },
  programOptions: { workingDirectory = process.cwd(), noOpen = false },
}) =>
  pipe(
    tap((content) => {
      assert(content);
    }),
    renderSvgFormat("dot"),
    tap((svg) => {
      assert(svg);
    }),
    tap((svg) =>
      pipe(
        () => path.resolve(workingDirectory, svgFile),
        (fileResolved) =>
          pipe(
            () => fse.outputFile(fileResolved, svg),
            unless(
              () => noOpen,
              () => {
                shell.exec(`open ${fileResolved}`, {
                  silent: true,
                });
              }
            )
          )()
      )()
    )
  );

export const mindmapToSvg =
  ({
    commandOptions: { svgFile = "resources-mindmap.svg" },
    programOptions: { workingDirectory = process.cwd(), noOpen = false },
  }) =>
  (puml) =>
    pipe(
      tap(() => {
        assert(puml);
      }),
      () => path.resolve(workingDirectory, svgFile),
      (svgFileFull) =>
        pipe(
          () => puml,
          render(),
          outputToFile(svgFileFull),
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
          })
        )()
    )();
