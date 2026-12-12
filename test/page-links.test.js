const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { test } = require("node:test");
const { join } = require("node:path");

test("in-page links resolve to a unique element", async () => {
  const html = await readFile(join(__dirname, "..", "index.html"), "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  const fragmentLinks = [...html.matchAll(/\bhref="#([^"]*)"/g)]
    .map((match) => match[1])
    .filter(Boolean);

  for (const fragment of fragmentLinks) {
    assert.equal(
      ids.filter((id) => id === fragment).length,
      1,
      `Expected #${fragment} to resolve to exactly one element`,
    );
  }
});
