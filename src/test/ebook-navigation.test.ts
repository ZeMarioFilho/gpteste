import { describe, expect, it } from "vitest";
import { chapters, getNeighbors, getSection } from "@/content/ebook";
import { initialClosedChapters } from "@/lib/ebook-navigation";
import { Route } from "@/routes/ebook.index";

describe("E-book entry and initial chapter state", () => {
  it.each([1, 2])("keeps chapter %i synthesis at its existing address after the case study", (number) => {
    const slug = `capitulo-${number}`;
    const chapter = chapters.find((item) => item.slug === slug);
    expect(chapter?.sections).toHaveLength(12);
    const synthesis = getSection(slug, "sintese-do-capitulo");
    expect(synthesis).toBeDefined();
    expect(chapter?.sections.at(-1)?.slug).toBe("sintese-do-capitulo");
    expect(getNeighbors(slug, "sintese-do-capitulo").prev?.section.slug).toMatch(/^estudo-de-caso-projeto-alfa/);
  });

  it("starts chapters 1 and 2 closed, with the opening expanded", () => {
    const closed = initialClosedChapters(chapters);
    expect(closed["capitulo-1"]).toBe(true);
    expect(closed["capitulo-2"]).toBe(true);
    expect(closed["abertura"]).toBe(false);
    expect(chapters.filter((chapter) => !chapter.isFront).every((chapter) => closed[chapter.slug])).toBe(true);
  });

  it("permanently redirects /ebook to the title page", () => {
    const beforeLoad = Route.options.beforeLoad;
    expect(beforeLoad).toBeTypeOf("function");
    try {
      if (typeof beforeLoad === "function") Reflect.apply(beforeLoad, undefined, [{}]);
      expect.fail("The entry must redirect instead of showing the old page");
    } catch (redirect) {
      expect(redirect).toMatchObject({
        options: {
          to: "/ebook/$capitulo/$secao",
          params: { capitulo: "abertura", secao: "folha-de-rosto" },
          statusCode: 301,
        },
      });
    }
  });
});