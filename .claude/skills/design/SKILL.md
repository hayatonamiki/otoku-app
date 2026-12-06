---
name: design
description: 要件から設計書だけを作る。コードは書かない。
disable-model-invocation: true
---

`docs/requirements.md` を読み、MVP分の設計書を `docs/design/` に書く。**コードは書かない。**

作るもの:
- `docs/design/data-model.md`: テーブル（ユーザー設定、キャンペーン、エントリー状況、通知履歴）と項目
- `docs/design/extraction-schema.md`: Museが返すJSONの形（期間・還元率・条件・対象決済・エントリー要否・公式URL）
- `docs/design/screens.md`: 画面一覧と遷移（オンボーディング、一覧、チェックリスト、設定）
- `docs/design/pipeline.md`: 毎日の処理の手順、失敗時の扱い、承認フロー
- `docs/design/sources.md`: 巡回先リストの形式（まず空の雛形）
- `docs/design/stack.md`: 技術スタック案と理由（1ページ）

ルール:
- 要件の「後回し」は設計しない。
- 決めきれない点は設計書の末尾に「未決」として列挙する。
- 完了時、決めたことと未決を5行以内で報告し、作者の承認を待つ。
