#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import input from "@inquirer/input";
import search from "@inquirer/search";
import { countUsage, search as searchGitmojis } from "./gitmojis.js";

async function commitWithGitmoji() {
  const draftPath = git("rev-parse", "--git-path", "SIMPLE_GITMOJI_DRAFT");
  if (!hasStagedChanges()) {
    console.error("No changes staged for commit. Use 'git add' to stage changes.");
    return 1;
  }

  const head = tryGit("rev-parse", "--verify", "HEAD");
  const draft = readDraft(draftPath, head);
  if (draft) console.log("The last commit failed. Your message is still here, so you can edit it or just press Enter.");

  const emoji = await promptEmojiSelection(draft?.emoji);
  const message = await promptCommitMessage(draft?.message);

  // Saved before committing, so that it survives a failing or interrupted hook.
  writeFileSync(draftPath, JSON.stringify({ head, emoji, message }));
  const { status } = spawnSync("git", ["commit", "-m", `${emoji} ${message}`], { stdio: "inherit" });
  if (status !== 0) {
    console.error("\nCommit failed. Your message is kept: run simple-gitmoji-committer again to reuse it.");
    return status ?? 1;
  }
  rmSync(draftPath, { force: true });
  return 0;
}

function git(...args) {
  const { error, status, stdout, stderr } = spawnSync("git", args, { encoding: "utf8" });
  if (error) throw error.code === "ENOENT" ? new Error("git was not found. Is it installed?") : error;
  if (status !== 0) throw new Error(stderr.trim());
  return stdout.trim();
}

function tryGit(...args) {
  try {
    return git(...args);
  } catch {
    return ""; // e.g. a repository without commits
  }
}

function hasStagedChanges() {
  return git("diff", "--cached", "--name-only") !== "";
}

/** The message of a failed commit, unless something else has been committed since. */
function readDraft(path, head) {
  try {
    const draft = JSON.parse(readFileSync(path, "utf8"));
    return draft.head === head ? draft : undefined;
  } catch {
    return undefined;
  }
}

function promptEmojiSelection(lastEmoji) {
  const usage = countUsage(tryGit("log", "-200", "--format=%s").split("\n"));
  return search({
    message: "Choose a Gitmoji for this commit:",
    default: lastEmoji,
    source: (term) => {
      const showJapanese = /[^\p{ASCII}\p{Emoji}\uFE0F\u200D]/u.test(term ?? "");
      return searchGitmojis(term, usage).map(({ emoji, code, description, ja }) => ({
        name: `${emoji} :${code}: ${description}${showJapanese ? ` ${ja}` : ""}`,
        short: `${emoji} :${code}: ${description}`,
        value: emoji,
      }));
    },
  });
}

function promptCommitMessage(lastMessage) {
  return input({
    message: "Enter your commit message:",
    default: lastMessage,
    prefill: "editable",
    validate: (message) => message.trim() !== "" || "Commit message cannot be empty.",
  });
}

try {
  process.exitCode = await commitWithGitmoji();
} catch (error) {
  const canceled = error.name === "ExitPromptError";
  console.error(canceled ? "Canceled. Nothing was committed." : `An error occurred: ${error.message}`);
  process.exitCode = canceled ? 130 : 1;
}
