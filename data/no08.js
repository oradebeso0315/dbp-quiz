window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["08"]={
 "no": "08",
 "title": "データの変換：ウィンドウ関数・結合・集計・VARIANT 型と JSON",
 "short": "ウィンドウ関数と VARIANT",
 "sec": "S3",
 "questions": [
  {
   "id": "08-1",
   "sec": "S3",
   "q": "bronze.customers には同じ customer_id の行が更新のたびに追加されています。customer_id ごとに updated_at が最も新しい1行だけを取り出す、最も適切な方法はどれですか？",
   "choices": [
    "ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) を付けて、その値が 1 の行だけ残す",
    "RANK() OVER (ORDER BY updated_at DESC) = 1 で絞る",
    "SELECT DISTINCT * を使う",
    "GROUP BY customer_id で MAX(updated_at) だけを求める"
   ],
   "answer": 0,
   "exp": [
    "正解。キーごとに新しい順に番号を振り、1 番だけ残すのが定番。QUALIFY を使えば短く書ける。",
    "PARTITION BY がないので、テーブル全体で最新の1件だけになってしまう。",
    "中身が少しでもちがう行は別の行として残る。最新を選ぶことはできない。",
    "最新の日時はわかるが、その行のほかの列が取れない（もう一度結合が必要）。"
   ],
   "point": "最新1件 → ROW_NUMBER + PARTITION BY キー + ORDER BY 時刻 DESC"
  },
  {
   "id": "08-2",
   "sec": "S3",
   "q": "GROUP BY による集計と、ウィンドウ関数（OVER）のちがいとして正しいものはどれですか？",
   "choices": [
    "どちらも結果の行数は同じになる",
    "GROUP BY は行がグループごとに1行にまとまり、ウィンドウ関数は元の行が残ったまま計算結果が付く",
    "GROUP BY でしか合計は計算できない",
    "ウィンドウ関数は GROUP BY と一緒にしか使えない"
   ],
   "answer": 1,
   "exp": [
    "行数は通常ちがう。GROUP BY はまとまり、ウィンドウ関数は元の行数のまま。",
    "正解。ウィンドウ関数は各行の横に「グループの合計」「順位」などを付け足す。",
    "SUM(x) OVER (PARTITION BY …) で、行を残したまま合計を出せる。",
    "ウィンドウ関数は GROUP BY なしで使える。"
   ],
   "point": "GROUP BY＝まとまる／ウィンドウ＝行が残る"
  },
  {
   "id": "08-3",
   "sec": "S3",
   "q": "売上のランキングで、同じ金額の店が2店ありました。同点があっても必ず1店だけを1位にしたい場合に使う関数はどれですか？",
   "choices": [
    "ROW_NUMBER()",
    "RANK()",
    "LAG()",
    "DENSE_RANK()"
   ],
   "answer": 0,
   "exp": [
    "正解。ROW_NUMBER は同点でも必ず別の番号を振るので、1位は1店だけになる。",
    "RANK は同点に同じ順位を付けるので、1位が2店になる。",
    "LAG は前の行の値を取る関数で、順位付けではない。",
    "DENSE_RANK も同点は同じ順位。1位が2店になる。"
   ],
   "point": "必ず1件 → ROW_NUMBER"
  },
  {
   "id": "08-4",
   "sec": "S3",
   "q": "毎日の売上テーブルで、各日の売上と「前日の売上」との差を計算したい。最も適切な関数はどれですか？",
   "choices": [
    "COUNT_IF(sales > 0)",
    "LAG(sales) OVER (ORDER BY sale_date)",
    "LEAD(sales) OVER (ORDER BY sale_date DESC) を GROUP BY と一緒に使う",
    "SUM(sales) GROUP BY sale_date"
   ],
   "answer": 1,
   "exp": [
    "条件に合う件数を数える関数で、前日比較ではない。",
    "正解。LAG は並び順で前の行の値を持ってくる。sales - LAG(sales) で前日との差になる。",
    "LEAD は次の行の値。DESC にすれば結果的に前日を指せるが、GROUP BY と組み合わせる必要はなく、わかりにくい。",
    "日ごとの合計は出るが、前日との比較はできない。"
   ],
   "point": "前の行の値 → LAG／次の行 → LEAD"
  },
  {
   "id": "08-5",
   "sec": "S3",
   "q": "今日届いたデータ（new_data）のうち、既存のテーブル（target）にまだ存在しない id の行だけを取り出したい。最も適切な結合はどれですか？",
   "choices": [
    "new_data CROSS JOIN target",
    "new_data LEFT ANTI JOIN target ON id",
    "new_data INNER JOIN target ON id",
    "new_data LEFT SEMI JOIN target ON id"
   ],
   "answer": 1,
   "exp": [
    "CROSS JOIN は全組み合わせを作る。差分の抽出には使わない。",
    "正解。LEFT ANTI JOIN は、左にあって右にない行だけを返す。",
    "INNER は両方にある行だけ。欲しいのとは逆。",
    "LEFT SEMI は左にあって右にもある行を返す。逆の結果になる。"
   ],
   "point": "左にあって右にない → LEFT ANTI JOIN"
  },
  {
   "id": "08-6",
   "sec": "S3",
   "q": "10億行の注文テーブルと、1,000行の店舗マスタを結合するクエリが遅い。シャッフルを減らして速くする方法として最も適切なのはどれですか？",
   "choices": [
    "店舗マスタを 1,000 個のパーティションに分ける",
    "結合をやめて CROSS JOIN にする",
    "注文テーブルをブロードキャストする",
    "店舗マスタをブロードキャストして結合する（/*+ BROADCAST(stores) */）"
   ],
   "answer": 3,
   "exp": [
    "小さいテーブルを細かく分けても効果はない。",
    "CROSS JOIN は全組み合わせを作るので、もっと重くなる。",
    "大きいテーブルをブロードキャストすると、メモリ不足（OOM）の原因になる。",
    "正解。小さいテーブルを全ノードにコピーすれば、大きいテーブルを動かさずに結合できる。"
   ],
   "point": "大×小 → 小さい方をブロードキャスト"
  },
  {
   "id": "08-7",
   "sec": "S3",
   "q": "MERGE INTO を実行すると、「ソースの複数の行がターゲットの同じ行に一致した」というエラーで失敗しました。ソース側の前処理として最も適切なものはどれですか？",
   "choices": [
    "WHEN MATCHED 句をすべて消す",
    "MERGE を INSERT INTO に変える",
    "ソースをキーごとに ROW_NUMBER で最新の1行に絞ってから MERGE する",
    "ターゲットのテーブルを削除する"
   ],
   "answer": 2,
   "exp": [
    "更新処理がなくなるだけで、正しい結果にならない。",
    "INSERT だけにすると、更新ができず重複が増える。",
    "正解。ソースに同じキーが複数あると MERGE は失敗する。ROW_NUMBER（または QUALIFY）で1キー1行にしてから MERGE する。",
    "データを失うだけで、根本の解決にならない。"
   ],
   "point": "MERGE の前にソースの重複を ROW_NUMBER で解消"
  },
  {
   "id": "08-8",
   "sec": "S3",
   "q": "店ごとに「全注文数」「キャンセル数」「日本の売上」を、テーブルを1回だけ読んで集計したい。最も適切な書き方はどれですか？",
   "choices": [
    "ウィンドウ関数で各行に3つの値を付ける",
    "PIVOT を3回使う",
    "条件ごとに3つのクエリを書いて UNION ALL する",
    "COUNT(*)、COUNT_IF(status='cancel')、SUM(amount) FILTER (WHERE region='JP') を1つの GROUP BY で使う"
   ],
   "answer": 3,
   "exp": [
    "行が残るので、店ごとの1行の集計表にはならない。",
    "PIVOT は行の値を列に変えるもので、この目的には遠回り。",
    "結果は出せるが、テーブルを3回読むことになり遅い。",
    "正解。COUNT_IF や FILTER 句を使えば、条件ごとの集計を1回の読み込みでまとめて出せる。"
   ],
   "point": "条件つき集計 → COUNT_IF / FILTER (WHERE …)"
  },
  {
   "id": "08-9",
   "sec": "S3",
   "q": "アプリのログを JSON で受け取っています。項目が頻繁に追加され、形も行ごとに少しずつ異なります。スキーマ変更なしで保存しつつ、検索も速くしたい。最も適切な列の型はどれですか？",
   "choices": [
    "VARIANT",
    "STRING（文字列のまま）",
    "STRUCT（スキーマを固定）",
    "BINARY"
   ],
   "answer": 0,
   "exp": [
    "正解。VARIANT は形が変わってもそのまま入り、解析済みの形で保存されるので読むのも速い。",
    "何でも入るが、読むたびに文字を解析するので遅い。",
    "読むのは速いが、項目が増えるたびにスキーマ変更が必要。",
    "バイナリでは中身を検索しにくい。"
   ],
   "point": "形がバラバラ・よく変わる JSON → VARIANT"
  },
  {
   "id": "08-10",
   "sec": "S3",
   "q": "VARIANT 型の列 v から、入れ子の user の中の name を文字列として取り出す書き方として正しいものはどれですか？",
   "choices": [
    "v['user']['name'] AS STRING",
    "v.user.name",
    "v:user.name::string",
    "get_json_object(v, 'user.name')"
   ],
   "answer": 2,
   "exp": [
    "この書き方は VARIANT の取り出しの記法ではない。",
    "ドットだけの書き方は STRUCT の場合。VARIANT はコロンで中に入る。",
    "正解。コロンで中に入り、ドットで下へ、:: で型を決める。",
    "get_json_object は文字列の JSON 向けの古い関数で、パスの書き方も '$.user.name' の形になる。"
   ],
   "point": "VARIANT の取り出し → v:a.b::型"
  },
  {
   "id": "08-11",
   "sec": "S3",
   "q": "文字列の列 raw_json を VARIANT に変換する関数はどれですか？",
   "choices": [
    "parse_json(raw_json)",
    "schema_of_json(raw_json)",
    "to_json(raw_json)",
    "from_json(raw_json)"
   ],
   "answer": 0,
   "exp": [
    "正解。parse_json は JSON 文字列を VARIANT に変換する。",
    "schema_of_json は JSON の形（スキーマ）を調べる関数。",
    "to_json は逆に、構造を JSON 文字列に変換する。",
    "from_json はスキーマを指定して STRUCT などに変換する関数。"
   ],
   "point": "文字列 → VARIANT は parse_json"
  },
  {
   "id": "08-12",
   "sec": "S3",
   "q": "VARIANT 列から amount を整数で取り出したいが、一部の行には文字が入っているかもしれません。エラーでクエリ全体を止めずに、変換できない値を NULL にするにはどうしますか？",
   "choices": [
    "v:amount::int を使う",
    "try_variant_get(v, '$.amount', 'int') を使う",
    "CAST(v AS INT) を使う",
    "explode(v:amount) を使う"
   ],
   "answer": 1,
   "exp": [
    "変換できない値があるとエラーになる可能性がある。",
    "正解。try_ が付く関数は、変換できない値をエラーにせず NULL にする。",
    "VARIANT 全体を整数にしようとしており、目的と合わない。",
    "explode は配列を行に分ける関数。"
   ],
   "point": "失敗するかも → try_variant_get / try_parse_json"
  },
  {
   "id": "08-13",
   "sec": "S3",
   "q": "注文テーブルの items 列は商品の配列です。商品ごとに1行にして集計したい。ただし、商品が0件（空の配列）の注文の行も結果に残したい。使うべきものはどれですか？",
   "choices": [
    "explode(items)",
    "array_contains(items, 'A')",
    "explode_outer(items)",
    "flatten(items)"
   ],
   "answer": 2,
   "exp": [
    "explode は配列が空や NULL の行を結果から消してしまう。",
    "array_contains は配列に値が含まれるかを調べる関数。",
    "正解。explode_outer は空や NULL の配列の行も、NULL として1行残す。",
    "flatten は配列の配列を1つの配列にする関数で、行は増えない。"
   ],
   "point": "空も残す → explode_outer"
  },
  {
   "id": "08-14",
   "sec": "S3",
   "q": "形が決まっていて今後も変わらない JSON 文字列を、決まった列を持つ構造に変換して、高速に読みたい。最も適切な方法はどれですか？",
   "choices": [
    "from_json(col, スキーマ) で STRUCT に変換する",
    "STRING のまま毎回 col:a で取り出す",
    "to_json で変換する",
    "画像として保存する"
   ],
   "answer": 0,
   "exp": [
    "正解。形が決まっているなら、スキーマを指定して STRUCT に変換すれば速く読める。（VARIANT でもよいが、選択肢の中ではこれが最適）",
    "文字列のままだと、読むたびに解析が必要で遅い。",
    "to_json は構造を文字列に戻す関数で、逆方向。",
    "意味がない。"
   ],
   "point": "形が決まっている → from_json + スキーマ → STRUCT"
  },
  {
   "id": "08-15",
   "sec": "S3",
   "q": "毎日届く JSON ファイルの項目が予告なく増減します。取り込みを止めずにブロンズに保存し、シルバーで必要な列だけを使いたい。最も適切な設計はどれですか？",
   "choices": [
    "ブロンズでは VARIANT 列にそのまま取り込み、シルバーで v:a.b::型 により必要な列を取り出して型を決める",
    "毎日、手作業でテーブルを作り直す",
    "ファイルを CSV に変換してから取り込む",
    "ブロンズでは厳密な STRUCT スキーマを固定し、合わない行は捨てる"
   ],
   "answer": 0,
   "exp": [
    "正解。ブロンズは自由に受け取り、シルバーで形を固める。メダリオンの考え方に合う。",
    "手作業は続かず、ミスのもと。",
    "入れ子の JSON は CSV で表しにくく、問題の解決にならない。",
    "固定のスキーマでは、項目が増えたときに取り込みが止まったり、データを失ったりする。"
   ],
   "point": "ブロンズは VARIANT で受け取り、シルバーで列を取り出す"
  },
  {
   "id": "08-16",
   "sec": "S3",
   "q": "VARIANT 列 v の中身がどんな形（スキーマ）になっているか調べたい。使う関数はどれですか？",
   "choices": [
    "parse_json(v)",
    "schema_of_variant(v)",
    "to_json(v)",
    "explode(v)"
   ],
   "answer": 1,
   "exp": [
    "parse_json は文字列を VARIANT にする関数。",
    "正解。schema_of_variant は VARIANT の形を返す。複数の行をまとめて調べるなら schema_of_variant_agg。",
    "to_json は JSON 文字列にするだけで、形の情報は返さない。",
    "explode は配列を行に分ける関数。"
   ],
   "point": "VARIANT の形を調べる → schema_of_variant"
  }
 ]
};
