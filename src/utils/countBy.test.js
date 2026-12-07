import { countBy } from "./countBy";

describe("countBy", () => {
  it("counts single keys", () => {
    expect(countBy([{ s: "a" }, { s: "b" }, { s: "a" }], (x) => x.s)).toEqual({ a: 2, b: 1 });
  });

  it("counts each key when several are returned", () => {
    expect(countBy([{ g: ["x", "y"] }, { g: ["x"] }], (x) => x.g)).toEqual({ x: 2, y: 1 });
  });
});
