import { sortData } from "./sortData";

const items = [
  { title: "b", score: 7 },
  { title: "a", score: null },
  { title: "c", score: 9 },
];

describe("sortData", () => {
  it("sorts numbers ascending and descending with missing values last", () => {
    expect(sortData(items, "score", "asc").map((i) => i.title)).toEqual(["b", "c", "a"]);
    expect(sortData(items, "score", "desc").map((i) => i.title)).toEqual(["c", "b", "a"]);
  });

  it("sorts strings", () => {
    expect(sortData(items, "title", "desc").map((i) => i.title)).toEqual(["c", "b", "a"]);
  });

  it("does not mutate the input", () => {
    const copy = [...items];
    sortData(items, "title");
    expect(items).toEqual(copy);
  });
});
