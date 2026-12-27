import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectVideoFrame } from "@/components/site/ProjectVideoFrame";
import { projects } from "@/lib/content";

describe("ProjectVideoFrame", () => {
  it.each([
    [
      "x-2LphCY0ig",
      "https://www.youtube.com/embed/x-2LphCY0ig?rel=0&modestbranding=1&playsinline=1&vq=hd1080&controls=1",
    ],
    [
      "https://vimeo.com/1239031181?share=copy",
      "https://player.vimeo.com/video/1239031181?title=0&byline=0&portrait=0&playsinline=1",
    ],
    [
      "https://player.vimeo.com/video/1233487679?badge=0",
      "https://player.vimeo.com/video/1233487679?badge=0",
    ],
  ])("renders %s with the expected player settings", (source, url) => {
    const { getByTitle } = render(
      <ProjectVideoFrame video={{ source }} fallbackTitle="Project video 1" />,
    );
    const frame = getByTitle("Project video 1");
    expect(frame).toHaveAttribute("src", url);
    expect(frame).toHaveAttribute("loading", "lazy");
    expect(frame).toHaveAttribute("allowfullscreen");
    expect(frame.getAttribute("allow")).not.toContain("autoplay");
  });

  it("uses the video's title and explicit autoplay permission", () => {
    const { getByTitle } = render(
      <ProjectVideoFrame
        video={{
          source: "https://player.vimeo.com/video/1234325476",
          title: "Book fest",
          allowAutoplay: true,
        }}
        fallbackTitle="Project video 1"
      />,
    );
    expect(getByTitle("Book fest").getAttribute("allow")).toContain("autoplay");
  });
});

describe("Portfolio content", () => {
  it("gives every case study a unique URL segment", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });

  it.each(projects)("uses supported video sources for $slug", ({ videos }) => {
    for (const { source } of videos ?? []) {
      expect(source).toMatch(
        /^(?:[\w-]{11}|https:\/\/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)\d+\/?(?:\?[^\s]*)?)$/,
      );
    }
  });
});
