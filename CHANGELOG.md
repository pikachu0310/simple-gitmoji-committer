# Changelog

## 2.0.0 (unreleased)

The command and its two prompts are the same as in 1.x.

### Fixed

- Messages are passed to git as they are. Before, the shell interpreted them: `"` disappeared, and `$(...)` or backticks were executed.
- A message is no longer lost when a commit hook fails or is interrupted. The next run offers the same emoji and message again.
- An empty message is asked for again instead of ending the command.
- Canceling with Ctrl+C says that nothing was committed.
- Outside a git repository, the error is one line instead of git's help text.

### Added

- Search in Japanese, such as `バグ` or `新機能`, and with common words such as `docs`, `feat` and `wip`.
- The Gitmojis used most in the last 200 commits of the repository come first.
- ✈️ `:airplane:` (Improve offline support), and descriptions in line with gitmoji.dev.

### Changed

- **Breaking:** Node.js 22.22.2+, 24.15+ or 26+ is required.
- **Breaking:** the exit code is 1 when nothing is staged or an error occurs, the exit code of git when the commit fails, and 130 when canceled. It was always 0 before.
- Search matches words instead of scattered letters, so unrelated Gitmojis no longer show up.
- `inquirer` and `inquirer-search-list` are replaced by `@inquirer/search` and `@inquirer/input`. An install is 13 packages instead of 70, with no known vulnerabilities.
- The npm package no longer contains the demo GIF.
