---
name: implement
description: docs/tasks.md のタスクを1つ実装し、テストを書く。設計は変えない。
disable-model-invocation: true
---

引数でタスクID（例: T3）を受け取る。なければ未着手の先頭を選ぶ。

手順:
1. `docs/tasks.md` と、関係する `docs/design/` だけを読む。
2. 受け入れ条件を満たすテストを先に書く。
3. 実装してテストを通す。
4. `docs/tasks.md` の状態を「完了」にする。
5. 変更点を3行以内で報告する。

ルール:
- 設計と食い違う、または設計に穴がある場合は実装を止め、`docs/questions.md` に質問を書いて報告する。設計を勝手に変えない。
- タスク範囲外の変更をしない。
- コミットは1タスク1コミット。
