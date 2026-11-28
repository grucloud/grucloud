const assert = require("assert");
const path = require("path");
const shell = require("shelljs");
const fse = require("fs-extra");

const { pipe, switchCase, tap, get, eq } = require("rubico");
const { unless } = require("rubico/x");
process.env.GV_FONT_QUIET = "1";
const { renderSvg } = require("@knowvah/dot-engine");
const logger = require("../logger")({ prefix: "dot2Svg" });

const graphOutputFileName =
  (type = "svg") =>
  (file) =>
    pipe([
      tap(() => {
        assert(file);
      }),
      () => path.parse(file),
      ({ name, dir }) => path.resolve(dir, `${name}.${type}`),
    ])();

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

exports.pumlToSvg =
  ({
    commandOptions: { pumlFile, type, plantumlJar },
    programOptions: { workingDirectory = process.cwd(), noOpen },
  }) =>
  (result) =>
    pipe([
      tap(() => {
        assert(result);
        assert(pumlFile);
        assert(plantumlJar);
        assert(type);
        //logger.debug(`pumlToSvg`);
      }),
      () => path.resolve(workingDirectory, pumlFile),
      (pumlFileFull) =>
        pipe([
          tap(() => fse.outputFile(pumlFileFull, result)),
          tap(() => {
            console.log(`Resource tree file written to: ${pumlFileFull}`);
          }),
          () => `java -jar ${plantumlJar} -t${type} ${pumlFileFull}`,
          tap((command) => {
            console.log(`Executing: '${command}'`);
          }),
          (command) =>
            shell.exec(command, {
              silent: true,
            }),
          switchCase([
            eq(get("code"), 0),
            pipe([
              get("stdout"),
              pipe([
                (stdout) => {
                  assert(true);
                },
                unless(
                  () => noOpen,
                  pipe([
                    () => graphOutputFileName({ file: pumlFileFull, type }),
                    (filename) => {
                      shell.exec(`open ${filename}`, {
                        silent: true,
                      });
                    },
                  ])
                ),
              ]),
            ]),
            pipe([
              get("stderr"),
              (stderr) => {
                throw Error(stderr);
              },
            ]),
          ]),
        ])(),
    ])();
