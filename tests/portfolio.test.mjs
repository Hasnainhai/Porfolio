import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { projects, profile, filters, researchURL } from "../Data/data.ts";

test("projects keep the right recordings when the grid is reordered", () => {
  const demos = projects.filter((p) => p.demo);
  assert.equal(demos.length, 6);
  assert.deepEqual(Object.fromEntries(demos.map((p) => [p.id, p.demo])), {
    karakoram: 1,
    citta: 2,
    zarozar: 3,
    rajasthan: 4,
    nanny: 5,
    emos: 6,
  });
  for (const { demo } of demos) {
    const clip = readFileSync("public/videos/project" + demo + ".mp4");
    assert.equal(clip.toString("ascii", 4, 8), "ftyp");
    const poster = readFileSync("public/previews/" + demo + ".webp");
    assert.equal(poster.toString("ascii", 8, 12), "WEBP");
  }
});

test("project IDs, groups and external links", () => {
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const id of ["sawari", "karakoram", "nanny", "carlo", "gemini", "wave"])
    assert.ok(projects.some((p) => p.id === id));
  for (const p of projects) {
    assert.ok(filters.slice(1).includes(p.group));
    if (p.link) assert.equal(new URL(p.link.href).protocol, "https:");
  }
  assert.equal(
    projects.find((p) => p.id === "sawari").link.href,
    profile.github + "/sawari.pk",
  );
  assert.ok(
    !projects.some((p) => p.link?.href.includes("br.com.w12.programafm")),
  );
  assert.equal(
    researchURL,
    profile.github + "/section23-onnx-freertos-experiments",
  );
});

test("the public CV is a non-empty downloadable PDF", () => {
  const cv = readFileSync("public" + profile.cv);
  assert.equal(cv.toString("ascii", 0, 5), "%PDF-");
  assert.ok(cv.length > 1024);
});
