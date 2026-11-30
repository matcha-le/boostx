import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The grader sets MAKEFUN_BOT_DIR to the repo root and
// MAKEFUN_OUTPUT_DIR to the output directory; both default
// to the repo root and "out" when run by hand.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Validate POSTS.json before copying: it must parse and hold a
// "posts" array of 1-4 full X status URLs (https://x.com/<handle>/status/<id>).
// A bad file fails loudly here instead of being copied through and refused later
// by the site. On a good file this stays silent, exactly like before.
const posts = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8"));
const statusUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (!posts || !Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4 || !posts.posts.every((p) => typeof p === "string" && statusUrl.test(p))) {
  throw new Error("POSTS.json must be an object with a posts array of 1-4 https://x.com/<handle>/status/<id> URLs");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
