# Changelog

このプロジェクトのすべての変更はこのファイルに記録されます。

フォーマットは [Keep a Changelog](https://keepachangelog.com/ja/1.0.0/) に基づいており、
このプロジェクトは [Semantic Versioning](https://semver.org/lang/ja/) に従っています。

## [Unreleased]

### 追加

- 金融リテラシー学習サイトをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/financial-literacy
    - サイト: https://financial-literacy-kappa.vercel.app/

## [0.16.0] - 2026-11-26

### 追加

- テキスト読み上げアプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/text-speaker-next-js-app
    - サイト: https://text-speaker-next-js-app.vercel.app/

## [0.15.0] - 2026-10-21

### 追加

- 収入可視化アプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/income-viewer-next-js-app
    - サイト: https://income-viewer-next-js-app.vercel.app/

## [0.14.0] - 2026-10-13

### 追加

- 人生可視化アプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/life-time-next-js-app
    - サイト: https://life-time-next-js-app.vercel.app/

## [0.13.1] - 2026-10-05

### 変更

- BMI・体重可視化アプリの名称と説明を更新

## [0.13.0] - 2026-10-04

### 追加

- BMI・体重ログをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/bmilog-next-js-app
    - サイト: https://bmilog-next-js-app.vercel.app/

## [0.12.3] - 2026-10-03

### 追加

- アプリ一覧に各アプリのGitHubリンクを「サイト」と横並びで表示

### 変更

- ヘッダーから「アプリ一覧」リンクを削除
- 「ブログアプリ」と「積立投資シミュレーター」の表示順を変更
- 配当可視化アプリと資産可視化アプリの説明を簡潔化

## [0.12.2] - 2026-10-03

### 追加

- Amply（消費アンペア計算アプリ）を一覧に追加

### 変更

- Amply の表示名を「消費アンペア計算アプリ」に変更

## [0.12.1] - 2026-09-01

### 変更

- 画像加工アプリの名称と説明を更新

## [0.12.0] - 2026-09-01

### 追加

- Story Snapをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/story-snap-next-js-app
    - サイト: https://story-snap-next-js-app.vercel.app/

## [0.11.2] - 2026-08-30

### 修正

- ダークモード設定の読み込みによる hydration mismatch を修正

## [0.11.1] - 2026-08-30

### 変更

- テーマ切替ボタンの文字ラベルを削除し、アイコンのみの表示に変更

## [0.11.0] - 2026-08-22

### 追加

- 家計負担割合計算アプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/cost-share-next-js-app
    - サイト: https://cost-share-iota.vercel.app/

## [0.10.0] - 2026-04-30

### 追加

- リバーシアプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/reversi-next-js-app
    - サイト: https://reversi-next-js-app.vercel.app/

## [0.9.0] - 2026-04-13

### 追加

- 積立投資シミュレーターをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/investment-simulator-vue-js
    - サイト: https://investment-simulator-vue-js.vercel.app/

## [0.8.0] - 2026-04-05

### 追加

- 家計簿アプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/household-management-next-js-app
    - サイト: https://household-management-next-js-app.vercel.app/

## [0.7.0] - 2026-03-02

### 追加

- NISA利用状況可視化アプリをアプリ一覧に追加
    - GitHub: https://github.com/TakuyaFukumura/nisa-next-js-app
    - サイト: https://nisa-next-js-app.vercel.app/

### 変更

- `README.md` を現況に合わせて更新
    - アプリ概要をSQLite/Hello worldの説明から自作アプリ紹介サイトの説明に変更
    - 技術スタックからSQLite（better-sqlite3）を削除
    - 機能セクションのアプリ一覧画面のURLを `/apps` から `/` に変更
    - プロジェクト構造から `lib/database.ts`・`api/message/`・`data/` を削除し、現状に合わせて更新
    - APIエンドポイントセクションを削除
    - データベースセクションを削除
    - カスタマイズセクションからメッセージ変更の説明を削除
    - テストファイル構成を現状に合わせて更新（database.test.ts削除、page.test.tsx追加）
    - テストの特徴からデータベーステストの説明を削除
    - トラブルシューティングからデータベース関連エラーの説明を削除

## [0.6.0] - 2026-02-28

### 追加

- アプリ名をクリックすると詳細画面（`/apps/:id`）へ遷移するリンクに変更
- カード全体をクリック可能にし、どこをクリックしても詳細画面へ遷移できるように変更
- 「サイトを見る」ボタンに `aria-label`（新しいタブで開く旨）を追加し、アクセシビリティを向上

### 変更

- ダークモード切り替えボタンのラベルを「切り替え後の状態」を示す文言に変更
    - ライトモード時: 「ライトモード」→「ダークモードにする」
    - ダークモード時: 「ダークモード」→「ライトモードにする」

### 削除

- 一覧画面の「詳細を見る →」リンクを削除（アプリ名リンク・カードクリックで代替）
- `docs/ui-ux-improvement.md`（実装完了のため削除）

## [0.5.0] - 2026-02-27

### 変更

- トップページ（`/`）のリダイレクトを廃止し、アプリ一覧を直接表示するよう変更
- `/apps` ルート（アプリ一覧ページ）を廃止
- アプリ詳細ページの「アプリ一覧に戻る」リンクを `/apps` から `/` に変更
- ヘッダーの「アプリ一覧」ナビゲーションリンクを `/apps` から `/` に変更

### 削除

- `docs/remove-redirect-design.md`（実装完了のため削除）

## [0.4.0] - 2026-02-27

### 追加

- 全アプリにデプロイ先URL（`siteUrl`）を設定
  - 配当可視化アプリ: https://divichart-next-js-app.vercel.app/
  - 資産可視化アプリ: https://visuasset-next-js-app.vercel.app/
  - Coast FIRE 必要資金計算アプリ: https://coast-fire-next-js-app.vercel.app/
  - ブログアプリ: https://blog-next-js-app-taupe.vercel.app/

### 変更

- アプリ一覧画面からGitHubリンクを削除し、デプロイ先リンクのみ表示するよう変更

## [0.3.0] - 2026-02-27

### 変更

- ホーム画面を削除し、ルートパス (`/`) をアプリ一覧画面 (`/apps`) へリダイレクトするよう変更
- DB関連処理（SQLite・`/api/message` エンドポイント・`lib/database.ts`）を削除
- `better-sqlite3` 依存パッケージを削除
- レイアウトのメタデータ（タイトル・説明文）をアプリ一覧に合わせて更新

## [0.2.0] - 2026-02-26

### 追加

- 自作アプリ紹介画面（一覧・詳細）を新規実装
    - アプリ一覧ページ (`/apps`)：作成者情報セクション・レスポンシブタイルグリッド（1/2/3カラム）
    - アプリ詳細ページ (`/apps/[id]`)：詳細説明・GitHubリンク・オプションのサイトリンク
    - ビルド最適化のため `generateStaticParams` を詳細ページに追加
- ヘッダーに「アプリ一覧」ナビゲーションリンクを追加
- ヘッダーのロゴをトップページへのリンクに変更
- 絵文字アイコンへの `aria-hidden="true"` 追加（アクセシビリティ向上）
- `siteUrl` をオプション型にし、未設定時はサイトリンクボタンを非表示に変更
- 仕様書 `docs/app-showcase-spec.md` を追加
- アプリ一覧・詳細ページおよびヘッダーのテストを追加
- `README.md` の「機能」「プロジェクト構造」「テスト」セクションを更新

## [0.1.0] - 初期リリース

### 追加

- SQLiteからメッセージを取得するシンプルなNext.jsアプリケーション
- ダークモード対応ヘッダー
- API エンドポイント (`/api/message`)
