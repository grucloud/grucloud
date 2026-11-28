const assert = require("assert");
const { pipe, tap, tryCatch } = require("rubico");
const path = require("path");

process.env.GV_FONT_QUIET = "1";
const { renderSvg } = require("@knowvah/dot-engine");

const { dotToSvg, pumlToSvg } = require("../toSvg");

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
  it.skip("pumlToSvg", async function () {
    pumlToSvg();
    assert(false);
  });
});
