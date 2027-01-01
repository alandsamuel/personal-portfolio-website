// Checks the built pages in dist/. Run with `npm test`, which builds first.
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = (file) => fs.readFileSync(`dist/${file}`, "utf8");
const count = (html, pattern) => [...html.matchAll(pattern)].length;
const home = read("index.html");
const notFound = read("404.html");

test("each page has one h1, a title and inlined CSS, and no placeholder left", () => {
  for (const html of [home, notFound]) {
    assert.equal(count(html, /<h1[ >]/g), 1);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<style>/);
    assert.doesNotMatch(html, /<!--(head|app)-->|rel="stylesheet"/);
  }
});

test("every project is a closed row with a heading, and a panel", () => {
  const rows = home.match(/<details[\s\S]*?<\/details>/g);
  assert.ok(rows.length > 0);
  for (const row of rows) {
    assert.doesNotMatch(row, /<details[^>]* open/);
    assert.match(row, /<summary[\s\S]*<h3[^>]*>[^<]+<\/h3>[\s\S]*<\/summary>/);
    assert.match(row, /class="project-panel"/);
  }
});

test("every impact claim comes with its proof", () => {
  const section = home.match(/<section id="impact"[\s\S]*?<\/section>/)[0];
  const claims = count(section, /<h3[ >]/g);
  assert.ok(claims > 0);
  assert.equal(count(section, />Proof<\/p><p>[^<]+<\/p>/g), claims);
});

test("roles at the same company share one heading", () => {
  const experience = home.slice(home.indexOf('id="experience"'));
  assert.equal(count(experience, /<h3[^>]*>SMBC Indonesia/g), 1);
});

test("every local image exists in the build", () => {
  const images = [...home.matchAll(/<img src="(\/[^"]+)"/g)];
  assert.ok(images.length > 0);
  for (const [, src] of images) assert.ok(fs.existsSync(`dist${src}`), src);
});

test("only the home page can be indexed", () => {
  assert.match(notFound, /name="robots" content="noindex"/);
  assert.doesNotMatch(home, /noindex/);
  assert.equal(count(read("sitemap.xml"), /<loc>/g), 1);
});
