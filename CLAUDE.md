# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

子供向けトーナメントバトル観戦アプリ。8体のキャラクターがトーナメント形式で戦い、優勝者が決まる。複数のパターン（テーマ）から選べる。ボタン操作でバトルを進め、シンプルなCSSアニメーションでバトル演出を楽しむ純粋フロントエンドアプリ。

## Tech Stack

- React 18 + Vite
- CSS Modules（コンポーネントごとにスコープ管理）
- バックエンド・DB なし（ブラウザのみで完結）

## Commands

```bash
npm install        # 依存関係インストール
npm run dev        # 開発サーバー起動（http://localhost:5173）
npm run dev -- --host 0.0.0.0  # LAN内の他端末からアクセスする場合
npm run build      # 本番ビルド（dist/ に出力）
npm run preview    # ビルド結果のローカルプレビュー
```

## Architecture

### パターン（テーマ）とキャラクター

`src/characters/index.js` がパターン・キャラクターデータの**唯一の定義元**。

#### パターンの追加方法

`PATTERNS` 配列に以下の形式で追加するだけ。他のファイル変更は不要。

```js
{
  id: "fruit",          // ユニークなID（英字）
  name: "くだもの",      // 表示名（選択画面 + ヘッダーの「○○トーナメント」に使われる）
  icon: "🍇",           // 選択画面の大きいアイコン（絵文字1つ）
  characters: [          // 必ず8体。emoji は全員ユニークにする
    { name: "ぶどう",   emoji: "🍇", color: "#6c3483" },
    { name: "いちご",   emoji: "🍓", color: "#e74c3c" },
    { name: "バナナ",   emoji: "🍌", color: "#f39c12" },
    { name: "りんご",   emoji: "🍎", color: "#27ae60" },
    { name: "もも",     emoji: "🍑", color: "#fd79a8" },
    { name: "スイカ",   emoji: "🍉", color: "#00b894" },
    { name: "みかん",   emoji: "🍊", color: "#e17055" },
    { name: "メロン",   emoji: "🍈", color: "#0984e3" },
  ],
},
```

- `color`: キャラアイコンの背景色（CSS カラーコード）
- パワー値は毎ゲーム自動でランダム生成（50〜100）されるので定義不要
- 選択画面のグリッドは自動で並ぶ（PC 3列 / モバイル 2列）

### トーナメント進行ロジック

- 8体 → 準々決勝（4試合）→ 準決勝（2試合）→ 決勝（1試合）の3ラウンド構成
- 勝敗は `power` 値 ± 乱数（±20）で決定し、番狂わせが起きる
- トーナメント全体の状態は `src/hooks/useTournament.js` カスタムフックで管理

### コンポーネント構成

```
App.jsx                  ← パターン選択 + トーナメント画面の切り替え
├─ PatternSelect.jsx     ← パターン選択画面
├─ TournamentBracket.jsx ← トーナメント表（上が決勝、下が準々決勝）
├─ BattleScene.jsx       ← バトルアニメーション演出
├─ CharacterIcon.jsx     ← 絵文字アイコン表示（共通部品、CSS変数 --icon-size でサイズ制御）
└─ WinnerScreen.jsx      ← 優勝キャラの発表画面
```

### バトルアニメーション

`BattleScene.jsx` で CSS `@keyframes` によるシンプルな演出（突進・衝突エフェクト・勝敗表示）を実装。アニメーション完了後に勝敗を確定させる。外部アニメーションライブラリは使わない。

アニメーション時間は CSS 変数 `--battle-duration`（デフォルト 1.5s）で一元管理。

## Conventions

- パターン・キャラクターデータはコンポーネント内にハードコードせず、必ず `src/characters/index.js` から import する
- 子供向けのため、フォントは大きめ（本文 18px 以上）・ボタンはタップしやすいサイズ（min-height: 48px）・色は鮮やかに
- CSS Modules のクラス名は camelCase（例: `.battleScene`, `.matchCard`）
- キャラアイコンのサイズは CSS 変数 `--icon-size` で制御する（レスポンシブ対応のため）
