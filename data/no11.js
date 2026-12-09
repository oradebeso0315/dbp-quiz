window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["11"]={
 "no": "11",
 "title": "ウィンドウ関数・結合・集計",
 "short": "ウィンドウ関数・結合・集計",
 "sec": "S3",
 "questions": [
  {
   "id": "11-1",
   "sec": "S3",
   "q": "bronze.customers には同じ customer_id の行が更新のたびに追加されています。customer_id ごとに updated_at が最も新しい1行だけを取り出す、最も適切な方法はどれですか？",
   "choices": [
    "SELECT DISTINCT * を使う",
    "GROUP BY customer_id で MAX(updated_at) だけを求める",
    "ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) を付けて、その値が 1 の行だけ残す",
    "RANK() OVER (ORDER BY updated_at DESC) = 1 で絞る"
   ],
   "answer": 2,
   "exp": [
    "中身が少しでもちがう行は別の行として残る。最新を選ぶことはできない。",
    "最新の日時はわかるが、その行のほかの列が取れない（もう一度結合が必要）。",
    "正解。キーごとに新しい順に番号を振り、1 番だけ残すのが定番。QUALIFY を使えば短く書ける。",
    "PARTITION BY がないので、テーブル全体で最新の1件だけになってしまう。"
   ],
   "point": "最新1件 → ROW_NUMBER + PARTITION BY キー + ORDER BY 時刻 DESC"
  },
  {
   "id": "11-2",
   "sec": "S3",
   "q": "GROUP BY による集計と、ウィンドウ関数（OVER）のちがいとして正しいものはどれですか？",
   "choices": [
    "GROUP BY でしか合計は計算できない",
    "ウィンドウ関数は GROUP BY と一緒にしか使えない",
    "GROUP BY は行がグループごとに1行にまとまり、ウィンドウ関数は元の行が残ったまま計算結果が付く",
    "どちらも結果の行数は同じになる"
   ],
   "answer": 2,
   "exp": [
    "SUM(x) OVER (PARTITION BY …) で、行を残したまま合計を出せる。",
    "ウィンドウ関数は GROUP BY なしで使える。",
    "正解。ウィンドウ関数は各行の横に「グループの合計」「順位」などを付け足す。",
    "行数は通常ちがう。GROUP BY はまとまり、ウィンドウ関数は元の行数のまま。"
   ],
   "point": "GROUP BY＝まとまる／ウィンドウ＝行が残る"
  },
  {
   "id": "11-3",
   "sec": "S3",
   "q": "売上のランキングで、同じ金額の店が2店ありました。同点があっても必ず1店だけを1位にしたい場合に使う関数はどれですか？",
   "choices": [
    "ROW_NUMBER()",
    "RANK()",
    "DENSE_RANK()",
    "LAG()"
   ],
   "answer": 0,
   "exp": [
    "正解。ROW_NUMBER は同点でも必ず別の番号を振るので、1位は1店だけになる。",
    "RANK は同点に同じ順位を付けるので、1位が2店になる。",
    "DENSE_RANK も同点は同じ順位。1位が2店になる。",
    "LAG は前の行の値を取る関数で、順位付けではない。"
   ],
   "point": "必ず1件 → ROW_NUMBER"
  },
  {
   "id": "11-4",
   "sec": "S3",
   "q": "毎日の売上テーブルで、各日の売上と「前日の売上」との差を計算したい。最も適切な関数はどれですか？",
   "choices": [
    "LEAD(sales) OVER (ORDER BY sale_date DESC) を GROUP BY と一緒に使う",
    "COUNT_IF(sales > 0)",
    "SUM(sales) GROUP BY sale_date",
    "LAG(sales) OVER (ORDER BY sale_date)"
   ],
   "answer": 3,
   "exp": [
    "LEAD は次の行の値。DESC にすれば結果的に前日を指せるが、GROUP BY と組み合わせる必要はなく、わかりにくい。",
    "条件に合う件数を数える関数で、前日比較ではない。",
    "日ごとの合計は出るが、前日との比較はできない。",
    "正解。LAG は並び順で前の行の値を持ってくる。sales - LAG(sales) で前日との差になる。"
   ],
   "point": "前の行の値 → LAG／次の行 → LEAD"
  },
  {
   "id": "11-5",
   "sec": "S3",
   "q": "今日届いたデータ（new_data）のうち、既存のテーブル（target）にまだ存在しない id の行だけを取り出したい。最も適切な結合はどれですか？",
   "choices": [
    "new_data CROSS JOIN target",
    "new_data INNER JOIN target ON id",
    "new_data LEFT ANTI JOIN target ON id",
    "new_data LEFT SEMI JOIN target ON id"
   ],
   "answer": 2,
   "exp": [
    "CROSS JOIN は全組み合わせを作る。差分の抽出には使わない。",
    "INNER は両方にある行だけ。欲しいのとは逆。",
    "正解。LEFT ANTI JOIN は、左にあって右にない行だけを返す。",
    "LEFT SEMI は左にあって右にもある行を返す。逆の結果になる。"
   ],
   "point": "左にあって右にない → LEFT ANTI JOIN"
  },
  {
   "id": "11-6",
   "sec": "S3",
   "q": "10億行の注文テーブルと、1,000行の店舗マスタを結合するクエリが遅い。シャッフルを減らして速くする方法として最も適切なのはどれですか？",
   "choices": [
    "店舗マスタをブロードキャストして結合する（/*+ BROADCAST(stores) */）",
    "店舗マスタを 1,000 個のパーティションに分ける",
    "結合をやめて CROSS JOIN にする",
    "注文テーブルをブロードキャストする"
   ],
   "answer": 0,
   "exp": [
    "正解。小さいテーブルを全ノードにコピーすれば、大きいテーブルを動かさずに結合できる。",
    "小さいテーブルを細かく分けても効果はない。",
    "CROSS JOIN は全組み合わせを作るので、もっと重くなる。",
    "大きいテーブルをブロードキャストすると、メモリ不足（OOM）の原因になる。"
   ],
   "point": "大×小 → 小さい方をブロードキャスト"
  },
  {
   "id": "11-7",
   "sec": "S3",
   "q": "MERGE INTO を実行すると、「ソースの複数の行がターゲットの同じ行に一致した」というエラーで失敗しました。ソース側の前処理として最も適切なものはどれですか？",
   "choices": [
    "MERGE を INSERT INTO に変える",
    "ソースをキーごとに ROW_NUMBER で最新の1行に絞ってから MERGE する",
    "WHEN MATCHED 句をすべて消す",
    "ターゲットのテーブルを削除する"
   ],
   "answer": 1,
   "exp": [
    "INSERT だけにすると、更新ができず重複が増える。",
    "正解。ソースに同じキーが複数あると MERGE は失敗する。ROW_NUMBER（または QUALIFY）で1キー1行にしてから MERGE する。",
    "更新処理がなくなるだけで、正しい結果にならない。",
    "データを失うだけで、根本の解決にならない。"
   ],
   "point": "MERGE の前にソースの重複を ROW_NUMBER で解消"
  },
  {
   "id": "11-8",
   "sec": "S3",
   "q": "店ごとに「全注文数」「キャンセル数」「日本の売上」を、テーブルを1回だけ読んで集計したい。最も適切な書き方はどれですか？",
   "choices": [
    "ウィンドウ関数で各行に3つの値を付ける",
    "条件ごとに3つのクエリを書いて UNION ALL する",
    "COUNT(*)、COUNT_IF(status='cancel')、SUM(amount) FILTER (WHERE region='JP') を1つの GROUP BY で使う",
    "PIVOT を3回使う"
   ],
   "answer": 2,
   "exp": [
    "行が残るので、店ごとの1行の集計表にはならない。",
    "結果は出せるが、テーブルを3回読むことになり遅い。",
    "正解。COUNT_IF や FILTER 句を使えば、条件ごとの集計を1回の読み込みでまとめて出せる。",
    "PIVOT は行の値を列に変えるもので、この目的には遠回り。"
   ],
   "point": "条件つき集計 → COUNT_IF / FILTER (WHERE …)"
  }
 ]
};
