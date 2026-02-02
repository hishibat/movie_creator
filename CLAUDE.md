# Project Memory - Daily Sharings Intro Video

## Project Overview
- **プロジェクト**: Daily Sharings アプリ紹介イントロ動画
- **技術スタック**: Remotion, React, Tailwind CSS v4, TypeScript
- **動画仕様**: 1920x1080, 30fps, 5秒 (150フレーム)

## App Information
- **アプリ名**: Daily Sharings
- **機能**: 音声記録による日記・ジャーナルアプリ
- **ターゲット**: 忙しい社会人
- **主要ベネフィット**: 自己理解が深まる
- **差別化ポイント**: タイピング不要、話すだけで記録できる

## Current Status (v8)
イントロ動画の実装完了。背景の見切れ問題を根本解決済み。

### 最終メッセージ
1. 「今日の自分、振り返れていますか？」（0-1.5秒）
2. 「話すだけで、自分が見えてくる」（1.5-3.5秒）
3. 「Daily Sharings」＋「声で綴る、あなたの物語」（3.5-5秒）

### 最新の技術仕様 (v8)
- 背景画像: 110%スケールで余裕確保
- パン範囲: 96px（安全範囲内のみ）
- objectFit: cover で確実に全体カバー
- タイトルシーン: ダークカード背景で視認性確保

## Key Assets
- `public/cosmic-background.png` - 宇宙背景画像 (3168x1344, PNG with RGBA)
- `src/DailySharingsIntro.tsx` - メインコンポジション
- `prompts/prompt1` - 背景見切れ修正用プロンプト

## Design Decisions
1. **背景画像のパン**: 右→左方向で「自己発見の旅」を表現（110%スケールで端が絶対見えない）
2. **色調**: 宇宙的で神秘的な雰囲気（内なる宇宙＝自分の心のメタファー）
3. **フォント**: 軽めのウェイトで圧迫感を軽減
4. **アニメーション**: シンプルで上品なフェードイン/アウト
5. **視認性**: タイトルシーンにダークカード背景を追加

## Development History
詳細は `DEVELOPMENT_LOG.md` を参照

### バージョン履歴
- v1: シンプルなタイトルのみ → 機能が伝わらない
- v2: 3シーン構成追加 → 画像未使用
- v3: 宇宙画像＋パーティクル追加 → 背景透明問題
- v4: フォールバックグラデーション → 違和感あり
- v5: CSS背景のみ → 画像未活用
- v6: 画像を正しく活用 + 音声記録を反映
- v7: パン範囲縮小 + テキスト視認性改善
- v8: prompt1に基づく根本修正（scale 1.1 + objectFit cover）← 現在

## Commands
```bash
npm run dev    # Remotion Studio起動
npm run build  # 動画ビルド
npm run lint   # ESLint + TypeScript チェック
```

## Critical Rules
- Remotionではアニメーションは必ず `useCurrentFrame()` で駆動
- CSSアニメーション・トランジションは使用禁止
- 背景画像は `public/` フォルダに配置し `staticFile()` で参照
- Tailwind CSS v4 使用（`@import "tailwindcss"` 形式）

## Next Steps (検討事項)
- [ ] 音声波形のビジュアルエフェクト追加を検討
- [ ] BGM/SE の追加を検討
- [ ] 動画のレンダリング・出力
