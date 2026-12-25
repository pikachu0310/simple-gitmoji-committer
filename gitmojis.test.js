import assert from "node:assert/strict";
import { test } from "node:test";
import { countUsage, gitmojis, search } from "./gitmojis.js";

const top = (term, usage) => search(term, usage)[0]?.emoji;

test("lists every Gitmoji once when nothing is typed", () => {
  assert.equal(search().length, gitmojis.length);
  assert.equal(new Set(gitmojis.map(({ emoji }) => emoji)).size, gitmojis.length);
});

test("finds the expected Gitmoji first", () => {
  const expected = { bug: "🐛", FIX: "🐛", feat: "✨", add: "✨", docs: "📝", test: "✅", refactor: "♻️", ":memo:": "📝", "🐛": "🐛", wip: "🚧", "remove dep": "➖" };
  for (const [term, emoji] of Object.entries(expected)) assert.equal(top(term), emoji, term);
});

test("searches in Japanese", () => {
  const expected = { バグ: "🐛", ﾊﾞｸﾞ: "🐛", 新機能: "✨", 追加: "✨", 削除: "🔥", 修正: "🐛", "依存 追加": "➕", テスト: "✅", 誤字: "✏️" };
  for (const [term, emoji] of Object.entries(expected)) assert.equal(top(term), emoji, term);
});

test("puts the most used Gitmoji first, but not above better matches", () => {
  const usage = countUsage(["📝 a", ":memo: b", "♻ c", "Merge branch 'x'", ""]);
  assert.deepEqual(
    [...usage],
    [
      ["📝", 2],
      ["♻️", 1],
    ],
  );
  assert.deepEqual(
    search("", usage)
      .slice(0, 3)
      .map(({ emoji }) => emoji),
    ["📝", "♻️", "🎨"],
  );
  assert.equal(top("bug", usage), "🐛");
});
