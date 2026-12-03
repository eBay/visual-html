import { INHERITED_PROPERTIES } from "../inherited-properties";
import generator = require("../../scripts/generate-inherited-properties");
const { getInheritedProperties } = generator;

test("the generated list is what mdn-data currently says", () => {
  // Fails when mdn-data is bumped without `npm run generate`, so the list
  // cannot quietly rot the way a hand written one does.
  expect(Array.from(INHERITED_PROPERTIES)).toEqual(getInheritedProperties());
});

test("covers the properties a default from a blank iframe cannot see", () => {
  for (const name of [
    "color",
    "font-family",
    "visibility",
    // SVG presentation attributes are inherited too, and this library walks
    // into SVG.
    "fill",
    "stroke",
    "stroke-width",
    "marker-end",
  ]) {
    expect(INHERITED_PROPERTIES.has(name)).toBe(true);
  }
});

test("excludes properties that reset per element", () => {
  for (const name of [
    "padding-left",
    "display",
    "object-position",
    "opacity",
  ]) {
    expect(INHERITED_PROPERTIES.has(name)).toBe(false);
  }
});
