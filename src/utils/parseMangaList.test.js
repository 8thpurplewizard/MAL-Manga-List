import { parseMangaList } from "./parseMangaList";

const pageWith = (items) => {
  const escaped = JSON.stringify(items).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<html><body><table data-items="${escaped}"></table></body></html>`;
};

describe("parseMangaList", () => {
  it("maps MAL fields to manga objects", () => {
    const [manga] = parseMangaList(
      pageWith([
        {
          manga_id: 2,
          manga_title: "Berserk",
          manga_image_path: "https://example.com/berserk.jpg",
          manga_score_val: 9.5,
          manga_num_chapters: "0",
          manga_num_volumes: 41,
          status: 1,
          manga_publishing_status: 1,
          genres: [
            { id: 1, name: "Action" },
            { id: 8, name: "Drama" },
          ],
        },
      ]),
    );

    expect(manga).toEqual({
      id: 2,
      title: "Berserk",
      imageUrl: "https://example.com/berserk.jpg",
      score: 9.5,
      chapters: null,
      volumes: 41,
      userStatus: "Reading",
      publishingStatus: "Publishing",
      genres: ["Action", "Drama"],
    });
  });

  it("decodes HTML entities in titles and stringifies numeric titles", () => {
    const mangas = parseMangaList(
      pageWith([
        { manga_id: 1, manga_title: 'Kaguya & Shirogane\'s "War"' },
        { manga_id: 2, manga_title: 20 },
      ]),
    );
    expect(mangas.map((m) => m.title)).toEqual(['Kaguya & Shirogane\'s "War"', "20"]);
  });

  it("falls back to N/A and empty genres for unknown values", () => {
    const [manga] = parseMangaList(pageWith([{ manga_id: 1, status: 99 }]));
    expect(manga.userStatus).toBe("N/A");
    expect(manga.publishingStatus).toBe("N/A");
    expect(manga.genres).toEqual([]);
  });

  it("throws when the page has no data-items", () => {
    expect(() => parseMangaList("<html><body>Not found</body></html>")).toThrow(/No manga data/);
  });
});
