# 情報科実践事例報告会2026 ポスターセッション

令和8年度 神奈川県高等学校教科研究会 情報部会 実践事例報告会（2026年12月25日）
午後の部ポスターセッションの案内ページです。

## ディレクトリ構成

```
.
├── index.html              ポスターセッション案内ページ（単体で動作）
├── docs/
│   └── timetable.pdf       ポスターセッションタイムテーブル
└── posters/
    ├── p13-kure.pdf        [P-13] 呉 桂一（横浜サイエンスフロンティア）
    ├── p21-kawanami.pdf    [P-21] 川浪 隆之（樟蔭）
    ├── p23-ogawa.pdf       [P-23] 小川 博之（城西大学附属城西）
    └── p31-tsuji.pdf       [P-31] 辻 誠一（関西創価）
```

## GitHub Pages で公開する

1. リポジトリにこの一式をそのままアップロード（`index.html` がリポジトリ直下に来るようにする）
2. Settings → Pages → Source を `Deploy from a branch` にし、ブランチと `/ (root)` を選択
3. 数分後に `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開される

リンクはすべて相対パスなので、サブディレクトリ配下でもそのまま動作します。

## ポスターを追加するとき

1. PDF を `posters/` に置く（ファイル名は `p22-fukuda.pdf` のように半角英数字で）
2. `index.html` の該当カードの

   ```html
   <span class="status wait">ポスター準備中</span>
   ```

   を次の形に差し替える

   ```html
   <a class="poster-link" href="posters/p22-fukuda.pdf" target="_blank" rel="noopener">ポスターを見る<span aria-hidden="true">&nbsp;↗</span></a>
   ```

## 未確定の項目

- Zoom 会議室のミーティング ID・パスコードは「（後日掲載）」のままです
- [P-22] 福田先生の発表タイトルはタイムテーブル PDF の表記を採用しています
