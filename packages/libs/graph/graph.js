import { pipe } from "riocuru";
import { layout } from "./layout.js";
import { toSvg } from "./svg.js";

const withDefaults = ({ title = "", subtitle = "", frames, arrows = [] }) => ({
  title,
  subtitle,
  frames,
  arrows,
});

// Draws boxes linked by arrows, from left to right. The boxes are in frames, which are in other frames:
// renderGraph({ title, subtitle, frames: [{ title, frames: [{ title, boxes: [{ id, type, name }] }] }], arrows: [{ from, to }] }) => svg
export const renderGraph = pipe(withDefaults, layout, toSvg);
