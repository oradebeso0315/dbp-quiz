window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["12"]={
 "no": "12",
 "title": "VARIANT 型と半構造化データ（JSON）",
 "short": "VARIANT と JSON",
 "sec": "S3",
 "questions": [
  {
   "id": "12-1",
   "sec": "S3",
   "q": "アプリのログを JSON で受け取っています。項目が頻繁に追加され、形も行ごとに少しずつ異なります。スキーマ変更なしで保存しつつ、検索も速くしたい。最も適切な列の型はどれですか？",
   "choices": [
    "VARIANT",
    "BINARY",
    "STRING（文字列のまま）",
    "STRUCT（スキーマを固定）"
   ],
   "answer": 0,
   "exp": [
    "正解。VARIANT は形が変わってもそのまま入り、解析済みの形で保存されるので読むのも速い。",
    "バイナリでは中身を検索しにくい。",
    "何でも入るが、読むたびに文字を解析するので遅い。",
    "読むのは速いが、項目が増えるたびにスキーマ変更が必要。"
   ],
   "point": "形がバラバラ・よく変わる JSON → VARIANT"
  },
  {
   "id": "12-2",
   "sec": "S3",
   "q": "VARIANT 型の列 v から、入れ子の user の中の name を文字列として取り出す書き方として正しいものはどれですか？",
   "choices": [
    "v:user.name::string",
    "v.user.name",
    "v['user']['name'] AS STRING",
    "get_json_object(v, 'user.name')"
   ],
   "answer": 0,
   "exp": [
    "正解。コロンで中に入り、ドットで下へ、:: で型を決める。",
    "ドットだけの書き方は STRUCT の場合。VARIANT はコロンで中に入る。",
    "この書き方は VARIANT の取り出しの記法ではない。",
    "get_json_object は文字列の JSON 向けの古い関数で、パスの書き方も '$.user.name' の形になる。"
   ],
   "point": "VARIANT の取り出し → v:a.b::型"
  },
  {
   "id": "12-3",
   "sec": "S3",
   "q": "文字列の列 raw_json を VARIANT に変換する関数はどれですか？",
   "choices": [
    "parse_json(raw_json)",
    "schema_of_json(raw_json)",
    "from_json(raw_json)",
    "to_json(raw_json)"
   ],
   "answer": 0,
   "exp": [
    "正解。parse_json は JSON 文字列を VARIANT に変換する。",
    "schema_of_json は JSON の形（スキーマ）を調べる関数。",
    "from_json はスキーマを指定して STRUCT などに変換する関数。",
    "to_json は逆に、構造を JSON 文字列に変換する。"
   ],
   "point": "文字列 → VARIANT は parse_json"
  },
  {
   "id": "12-4",
   "sec": "S3",
   "q": "VARIANT 列から amount を整数で取り出したいが、一部の行には文字が入っているかもしれません。エラーでクエリ全体を止めずに、変換できない値を NULL にするにはどうしますか？",
   "choices": [
    "v:amount::int を使う",
    "CAST(v AS INT) を使う",
    "explode(v:amount) を使う",
    "try_variant_get(v, '$.amount', 'int') を使う"
   ],
   "answer": 3,
   "exp": [
    "変換できない値があるとエラーになる可能性がある。",
    "VARIANT 全体を整数にしようとしており、目的と合わない。",
    "explode は配列を行に分ける関数。",
    "正解。try_ が付く関数は、変換できない値をエラーにせず NULL にする。"
   ],
   "point": "失敗するかも → try_variant_get / try_parse_json"
  },
  {
   "id": "12-5",
   "sec": "S3",
   "q": "注文テーブルの items 列は商品の配列です。商品ごとに1行にして集計したい。ただし、商品が0件（空の配列）の注文の行も結果に残したい。使うべきものはどれですか？",
   "choices": [
    "flatten(items)",
    "explode(items)",
    "explode_outer(items)",
    "array_contains(items, 'A')"
   ],
   "answer": 2,
   "exp": [
    "flatten は配列の配列を1つの配列にする関数で、行は増えない。",
    "explode は配列が空や NULL の行を結果から消してしまう。",
    "正解。explode_outer は空や NULL の配列の行も、NULL として1行残す。",
    "array_contains は配列に値が含まれるかを調べる関数。"
   ],
   "point": "空も残す → explode_outer"
  },
  {
   "id": "12-6",
   "sec": "S3",
   "q": "形が決まっていて今後も変わらない JSON 文字列を、決まった列を持つ構造に変換して、高速に読みたい。最も適切な方法はどれですか？",
   "choices": [
    "STRING のまま毎回 col:a で取り出す",
    "from_json(col, スキーマ) で STRUCT に変換する",
    "画像として保存する",
    "to_json で変換する"
   ],
   "answer": 1,
   "exp": [
    "文字列のままだと、読むたびに解析が必要で遅い。",
    "正解。形が決まっているなら、スキーマを指定して STRUCT に変換すれば速く読める。（VARIANT でもよいが、選択肢の中ではこれが最適）",
    "意味がない。",
    "to_json は構造を文字列に戻す関数で、逆方向。"
   ],
   "point": "形が決まっている → from_json + スキーマ → STRUCT"
  },
  {
   "id": "12-7",
   "sec": "S3",
   "q": "毎日届く JSON ファイルの項目が予告なく増減します。取り込みを止めずにブロンズに保存し、シルバーで必要な列だけを使いたい。最も適切な設計はどれですか？",
   "choices": [
    "ブロンズでは VARIANT 列にそのまま取り込み、シルバーで v:a.b::型 により必要な列を取り出して型を決める",
    "ファイルを CSV に変換してから取り込む",
    "毎日、手作業でテーブルを作り直す",
    "ブロンズでは厳密な STRUCT スキーマを固定し、合わない行は捨てる"
   ],
   "answer": 0,
   "exp": [
    "正解。ブロンズは自由に受け取り、シルバーで形を固める。メダリオンの考え方に合う。",
    "入れ子の JSON は CSV で表しにくく、問題の解決にならない。",
    "手作業は続かず、ミスのもと。",
    "固定のスキーマでは、項目が増えたときに取り込みが止まったり、データを失ったりする。"
   ],
   "point": "ブロンズは VARIANT で受け取り、シルバーで列を取り出す"
  },
  {
   "id": "12-8",
   "sec": "S3",
   "q": "VARIANT 列 v の中身がどんな形（スキーマ）になっているか調べたい。使う関数はどれですか？",
   "choices": [
    "to_json(v)",
    "schema_of_variant(v)",
    "explode(v)",
    "parse_json(v)"
   ],
   "answer": 1,
   "exp": [
    "to_json は JSON 文字列にするだけで、形の情報は返さない。",
    "正解。schema_of_variant は VARIANT の形を返す。複数の行をまとめて調べるなら schema_of_variant_agg。",
    "explode は配列を行に分ける関数。",
    "parse_json は文字列を VARIANT にする関数。"
   ],
   "point": "VARIANT の形を調べる → schema_of_variant"
  }
 ]
};
