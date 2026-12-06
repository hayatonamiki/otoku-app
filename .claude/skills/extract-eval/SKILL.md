---
name: extract-eval
description: Museの抽出精度を、お手本ページと期待JSONで検証する。
disable-model-invocation: true
---

目的: 「公式ページから正しくキャンペーン情報を抜けるか」を、アプリを作る前に確かめる。

手順:
1. `eval/samples/` に、キャンペーンページの本文（`.txt`）と期待JSON（`.expected.json`）の組を置く。最初は3〜5組。
   - 作者が用意できない場合は、作者に「公式のキャンペーンページを3〜5個、本文をコピーして渡してほしい」と依頼する。
2. 期待JSONは `docs/design/extraction-schema.md` の形に従う。
3. `eval/run.py` を作り、各サンプルをMuseに渡して、返ったJSONを期待JSONと項目ごとに比べる。
4. 結果を `eval/report.md` に表で出す（項目別の一致率、間違いの例）。

報告:
- 項目別の一致率と、間違いが多い項目
- 精度が足りない場合の手当て案（プロンプト改善、Sparkへの切り替え、前処理）

ルール:
- APIキーは環境変数 `MUSE_API_KEY` から読む。コードに書かない。
- 精度が低い項目があれば、設計や要件を直す前に作者へ報告する。
