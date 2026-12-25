// Emoji, code and description: https://gitmoji.dev (MIT)
// [emoji, code, description, Japanese description, extra search words]
export const gitmojis = [
  ["🎨", "art", "Improve structure / format of the code", "コードの構造や形式を整える", "整形 style"],
  ["⚡️", "zap", "Improve performance", "性能を上げる", "高速化 改善 perf"],
  ["🔥", "fire", "Remove code or files", "コードやファイルを削除", "消す delete"],
  ["🐛", "bug", "Fix a bug", "バグを修正", "直す 不具合"],
  ["🚑️", "ambulance", "Critical hotfix", "緊急の修正", "直す"],
  ["✨", "sparkles", "Introduce new features", "新機能を追加", "add"],
  ["📝", "memo", "Add or update documentation", "ドキュメントを追加・更新", "文書 説明 docs readme"],
  ["🚀", "rocket", "Deploy stuff", "デプロイ", "公開 本番"],
  ["💄", "lipstick", "Add or update the UI and style files", "UIや見た目を追加・更新", "画面 デザイン css"],
  ["🎉", "tada", "Begin a project", "プロジェクトを開始", "最初 初期 init"],
  ["✅", "white_check_mark", "Add, update, or pass tests", "テストを追加・更新・通す", ""],
  ["🔒️", "lock", "Fix security or privacy issues", "セキュリティやプライバシーの問題を修正", "脆弱性 安全"],
  ["🔐", "closed_lock_with_key", "Add or update secrets", "秘密情報を追加・更新", "鍵 シークレット"],
  ["🔖", "bookmark", "Release / Version tags", "リリース・バージョンのタグ", "版"],
  ["🚨", "rotating_light", "Fix compiler / linter warnings", "コンパイラやリンターの警告を修正", "lint エラー"],
  ["🚧", "construction", "Work in progress", "作業中", "途中 wip"],
  ["💚", "green_heart", "Fix CI Build", "CIのビルドを修正", "直す"],
  ["⬇️", "arrow_down", "Downgrade dependencies", "依存を下げる", "ダウングレード"],
  ["⬆️", "arrow_up", "Upgrade dependencies", "依存を上げる", "アップグレード 更新"],
  ["📌", "pushpin", "Pin dependencies to specific versions", "依存のバージョンを固定", ""],
  ["👷", "construction_worker", "Add or update CI build system", "CIのビルドを追加・更新", ""],
  ["📈", "chart_with_upwards_trend", "Add or update analytics or track code", "分析や計測を追加・更新", "解析"],
  ["♻️", "recycle", "Refactor code", "リファクタリング", "整理 改善"],
  ["➕", "heavy_plus_sign", "Add a dependency", "依存を追加", "ライブラリ パッケージ"],
  ["➖", "heavy_minus_sign", "Remove a dependency", "依存を削除", "ライブラリ パッケージ 消す"],
  ["🔧", "wrench", "Add or update configuration files", "設定ファイルを追加・更新", "config chore"],
  ["🔨", "hammer", "Add or update development scripts", "開発用スクリプトを追加・更新", "ツール"],
  ["🌐", "globe_with_meridians", "Internationalization and localization", "国際化・多言語対応", "翻訳 i18n"],
  ["✏️", "pencil2", "Fix typos", "誤字を修正", "脱字 タイポ 直す"],
  ["💩", "poop", "Write bad code that needs to be improved", "改善が必要なひどいコード", ""],
  ["⏪️", "rewind", "Revert changes", "変更を元に戻す", "取り消し リバート"],
  ["🔀", "twisted_rightwards_arrows", "Merge branches", "ブランチをマージ", "統合"],
  ["📦️", "package", "Add or update compiled files or packages", "ビルド済みファイルやパッケージを追加・更新", ""],
  ["👽️", "alien", "Update code due to external API changes", "外部APIの変更に対応", ""],
  ["🚚", "truck", "Move or rename resources (e.g.: files, paths, routes)", "ファイルなどを移動・名前変更", "リネーム"],
  ["📄", "page_facing_up", "Add or update license", "ライセンスを追加・更新", ""],
  ["💥", "boom", "Introduce breaking changes", "破壊的変更", "互換性"],
  ["🍱", "bento", "Add or update assets", "画像などの素材を追加・更新", "アセット"],
  ["♿️", "wheelchair", "Improve accessibility", "アクセシビリティを改善", ""],
  ["💡", "bulb", "Add or update comments in source code", "ソースコードのコメントを追加・更新", ""],
  ["🍻", "beers", "Write code drunkenly", "酔ってコードを書く", "お酒"],
  ["💬", "speech_balloon", "Add or update text and literals", "文言を追加・更新", "テキスト 文章"],
  ["🗃️", "card_file_box", "Perform database related changes", "データベース関連の変更", "db"],
  ["🔊", "loud_sound", "Add or update logs", "ログを追加・更新", ""],
  ["🔇", "mute", "Remove logs", "ログを削除", "消す"],
  ["👥", "busts_in_silhouette", "Add or update contributor(s)", "貢献者を追加・更新", ""],
  ["🚸", "children_crossing", "Improve user experience / usability", "使いやすさを改善", "ux"],
  ["🏗️", "building_construction", "Make architectural changes", "設計・アーキテクチャの変更", "構造"],
  ["📱", "iphone", "Work on responsive design", "レスポンシブデザイン", "スマホ モバイル"],
  ["🤡", "clown_face", "Mock things", "モックを作る", ""],
  ["🥚", "egg", "Add or update an easter egg", "イースターエッグを追加・更新", "隠し機能"],
  ["🙈", "see_no_evil", "Add or update a .gitignore file", ".gitignoreを追加・更新", "無視"],
  ["📸", "camera_flash", "Add or update snapshots", "スナップショットを追加・更新", ""],
  ["⚗️", "alembic", "Perform experiments", "実験", "試す"],
  ["🔍️", "mag", "Improve SEO", "SEOを改善", ""],
  ["🏷️", "label", "Add or update types", "型を追加・更新", ""],
  ["🌱", "seedling", "Add or update seed files", "シードファイルを追加・更新", "初期データ"],
  ["🚩", "triangular_flag_on_post", "Add, update, or remove feature flags", "機能フラグを追加・更新・削除", ""],
  ["🥅", "goal_net", "Catch errors", "エラーを捕捉", "例外 エラー処理"],
  ["💫", "dizzy", "Add or update animations and transitions", "アニメーションを追加・更新", "動き"],
  ["🗑️", "wastebasket", "Deprecate code that needs to be cleaned up", "非推奨にする", "廃止"],
  ["🛂", "passport_control", "Work on code related to authorization, roles and permissions", "認可・権限の処理", "認証 ロール"],
  ["🩹", "adhesive_bandage", "Simple fix for a non-critical issue", "重大でない問題の簡単な修正", "直す"],
  ["🧐", "monocle_face", "Data exploration/inspection", "データの調査・確認", ""],
  ["⚰️", "coffin", "Remove dead code", "使われていないコードを削除", "不要 消す"],
  ["🧪", "test_tube", "Add a failing test", "失敗するテストを追加", ""],
  ["👔", "necktie", "Add or update business logic", "ビジネスロジックを追加・更新", "業務"],
  ["🩺", "stethoscope", "Add or update healthcheck", "ヘルスチェックを追加・更新", ""],
  ["🧱", "bricks", "Infrastructure related changes", "インフラ関連の変更", ""],
  ["🧑‍💻", "technologist", "Improve developer experience", "開発体験を改善", "dx"],
  ["💸", "money_with_wings", "Add sponsorships or money related infrastructure", "スポンサーやお金に関する基盤", "課金"],
  ["🧵", "thread", "Add or update code related to multithreading or concurrency", "並行・並列処理のコードを追加・更新", "スレッド 非同期"],
  ["🦺", "safety_vest", "Add or update code related to validation", "検証・バリデーションを追加・更新", "入力チェック"],
  ["✈️", "airplane", "Improve offline support", "オフライン対応を改善", ""],
].map(([emoji, code, description, ja, words]) => ({ emoji, code, description, ja, words }));

const normalize = (text) =>
  text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\uFE0F/g, "");

/** Counts how often each Gitmoji starts one of the given commit subjects. */
export function countUsage(subjects) {
  const counts = new Map();
  for (const subject of subjects.map(normalize)) {
    const used = gitmojis.find(({ emoji, code }) => subject.startsWith(normalize(emoji)) || subject.startsWith(`:${code}:`));
    if (used) counts.set(used.emoji, (counts.get(used.emoji) ?? 0) + 1);
  }
  return counts;
}

/** Best match first, then most used, then the order of the list above. */
export function search(term = "", usage = new Map()) {
  const query = normalize(term).trim();
  const terms = query.split(/\s+/);

  const rank = ({ emoji, code, description, ja, words }) => {
    if (code === query) return 0;
    const text = normalize(`${emoji} :${code}: ${description} ${ja} ${words}`);
    if (!terms.every((t) => text.includes(t))) return 3;
    return terms.every((t) => ` ${text.replace(/[:_/(.]/g, " ")}`.includes(` ${t}`)) ? 1 : 2;
  };

  return gitmojis
    .map((gitmoji) => ({ gitmoji, rank: rank(gitmoji), used: usage.get(gitmoji.emoji) ?? 0 }))
    .filter(({ rank }) => rank < 3)
    .sort((a, b) => a.rank - b.rank || b.used - a.used)
    .map(({ gitmoji }) => gitmoji);
}
