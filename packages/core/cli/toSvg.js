import assert from "assert";
import path from "path";
import { openTarget } from "../utils/shellRun.js";
import { outputFile } from "../utils/outputFile.js";
import { pipe, tap, unless } from "riocuru";
import { render } from "@grucloud/mindmap";
import { renderSvg } from "@knowvah/dot-engine";
import createLogger from "../logger.js";
process.env.GV_FONT_QUIET = "1";
const logger = createLogger({ prefix: "dot2Svg" });

const renderSvgFormat = (format) => (content) => renderSvg(content, format);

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
            () => svg,
            outputFile(fileResolved),
            unless(
              () => noOpen,
              pipe(() => fileResolved, openTarget)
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
          outputFile(svgFileFull),
          unless(
            () => noOpen,
            pipe(() => svgFileFull, openTarget)
          ),
          tap(() => {
            console.log(`Resource tree written to: ${svgFileFull}`);
          })
        )()
    )();
