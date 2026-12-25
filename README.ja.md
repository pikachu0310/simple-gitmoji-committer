# simple-gitmoji-committer

[English](./README.md) | 日本語

[Gitmoji](https://gitmoji.dev) を選んで、メッセージを書くだけ。準備も設定ファイルもいらず、ネットがなくても動きます。

![言葉を入力して Gitmoji を選び、コミットメッセージを書く様子](./simple-gitmoji-committer.gif)

## インストール

Node.js 22.22.2 以上、24.15 以上、26 以上のいずれかが必要です。

```bash
npm install -g simple-gitmoji-committer
```

## 使い方

```bash
git add .
simple-gitmoji-committer
```

1. 言葉を入力するか ↑↓ で選び、Enter を押します。`バグ` でも `bug` でも探せます。
2. コミットメッセージを書きます。

`✨ ログイン機能を追加` のようなコミットができます。

- そのリポジトリの直近 200 コミットでよく使われた Gitmoji が上に並びます。
- コミットフックが失敗しても、書いたメッセージは残ります。直してからもう一度実行してください。
- Ctrl+C でやめると、コミットされません。

短く打ちたいときは、git のエイリアスを作ると `git gm` で使えます。

```bash
git config --global alias.gm '!simple-gitmoji-committer'
```

## 開発

```bash
npm install
npm test
npm run lint
```

`npm run fix` で書式を直せます。変更点は [CHANGELOG.md](./CHANGELOG.md)（英語）にあります。

## ライセンス

MIT。Gitmoji の一覧は [gitmoji](https://github.com/carloscuesta/gitmoji)（MIT）のものです。
