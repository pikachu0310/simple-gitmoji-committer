# simple-gitmoji-committer

English | [日本語](./README.ja.md)

Pick a [Gitmoji](https://gitmoji.dev), type a message, done. No setup, no config file, no network access.

![Choosing a Gitmoji by typing a word, then entering a commit message](./simple-gitmoji-committer.gif)

## Install

Requires Node.js 22.22.2+, 24.15+ or 26+.

```bash
npm install -g simple-gitmoji-committer
```

## Usage

```bash
git add .
simple-gitmoji-committer
```

1. Type to search, or use ↑↓, and press Enter. `bug`, `docs` and `バグ` all work.
2. Enter your commit message.

This creates a commit such as `✨ Add user login`.

- The Gitmojis used most in the repository's last 200 commits come first.
- If a commit hook fails, your message is kept. Fix the problem and run the command again.
- Ctrl+C cancels without committing.

For a shorter command, add a git alias and run `git gm`:

```bash
git config --global alias.gm '!simple-gitmoji-committer'
```

## Development

```bash
npm install
npm test
npm run lint
```

`npm run fix` fixes formatting. See [CHANGELOG.md](./CHANGELOG.md) for changes.

## License

MIT. The list of Gitmojis comes from [gitmoji](https://github.com/carloscuesta/gitmoji) (MIT).
