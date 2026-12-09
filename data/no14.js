window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["14"]={
 "no": "14",
 "title": "UDF：Python・Pandas・SQL・Unity Catalog 関数",
 "short": "UDF と UC 関数",
 "sec": "S1",
 "questions": [
  {
   "id": "14-1",
   "sec": "S1",
   "q": "Python UDF で各行のスコアを計算する処理が、データ量の増加とともに非常に遅くなりました。Python のライブラリ（NumPy など）は使い続けたい。最も効果的な改善はどれですか？",
   "choices": [
    "Pandas UDF（@pandas_udf）に書き換え、Arrow でまとめて処理する",
    "collect() でドライバーに集めてから計算する",
    "Python UDF の中で print を減らす",
    "クラスタのドライバーだけを大きくする"
   ],
   "answer": 0,
   "exp": [
    "正解。Pandas UDF は多くの行をまとめて渡す（ベクトル化）ので、1行ずつの Python UDF より速い。",
    "大量データをドライバーに集めるとメモリ不足になり、並列処理もできない。",
    "多少は変わるかもしれないが、1行ずつ往復する根本の問題は残る。",
    "UDF の処理はワーカーで行われる。ドライバーだけ大きくしても改善しない。"
   ],
   "point": "Python UDF が遅い → Pandas UDF（ベクトル化）"
  },
  {
   "id": "14-2",
   "sec": "S1",
   "q": "Python UDF が、組み込み関数や SQL UDF に比べて遅くなりやすい主な理由はどれですか？",
   "choices": [
    "Python UDF はキャッシュを消すから",
    "Python は計算を間違えやすいから",
    "データを1行ずつ Spark（JVM）と Python の間で変換・往復させ、Spark が中身を最適化できないから",
    "Python UDF はドライバーだけで動くから"
   ],
   "answer": 2,
   "exp": [
    "キャッシュとは関係ない。",
    "計算の正確さとは関係ない。",
    "正解。行ごとの変換・往復のコストがかかり、Spark からは中身の見えない箱なので最適化もできない。",
    "UDF はワーカーで分散して動く。"
   ],
   "point": "Python UDF＝1行ずつ往復＋最適化されない"
  },
  {
   "id": "14-3",
   "sec": "S1",
   "q": "価格に 1.1 を掛けた列を作るために、開発者が Python UDF を作ろうとしています。最も適切なアドバイスはどれですか？",
   "choices": [
    "UDF は使わず、price * 1.1 という組み込みの式で書く",
    "Pandas UDF にするべき",
    "Python UDF で問題ない",
    "Scala で UDF を書くべき"
   ],
   "answer": 0,
   "exp": [
    "正解。組み込みの式・関数で書けるなら、それが一番速く、最適化もされる。",
    "Pandas UDF は Python UDF より速いが、そもそも UDF がいらない。",
    "動くが、不要な UDF で遅くなる。",
    "UDF を書く必要がない。"
   ],
   "point": "まず組み込み関数・式で書けないか考える"
  },
  {
   "id": "14-4",
   "sec": "S1",
   "q": "全社で共通の「顧客ランク判定」ロジックを1か所で管理し、許可された人だけが SQL ウェアハウスやノートブックから使えるようにしたい。最も適切な方法はどれですか？",
   "choices": [
    "一時ビューとして定義する",
    "各自のノートブックに同じ Python UDF をコピーする",
    "ロジックを Wiki に書いて各自で実装してもらう",
    "Unity Catalog に関数（CREATE FUNCTION main.util.rank …）を作り、利用者に EXECUTE 権限を付ける"
   ],
   "answer": 3,
   "exp": [
    "一時ビューはセッション限りで、共有も権限管理もできない。",
    "コピーすると、修正のたびに全員分を直す必要があり、ずれも起きる。",
    "実装がばらばらになり、同じ結果にならない。",
    "正解。UC 関数は1か所で管理でき、EXECUTE 権限で使える人を決められる。"
   ],
   "point": "共有・権限管理 → Unity Catalog 関数＋EXECUTE"
  },
  {
   "id": "14-5",
   "sec": "S1",
   "q": "Unity Catalog に登録された関数 main.util.mask_email を、分析チームが SELECT 文の中で使えるようにするために必要な権限はどれですか？（カタログ・スキーマの USE 権限はあるものとします）",
   "choices": [
    "READ FILES ON FUNCTION",
    "SELECT ON FUNCTION",
    "EXECUTE ON FUNCTION",
    "MODIFY ON FUNCTION"
   ],
   "answer": 2,
   "exp": [
    "READ FILES は外部ロケーション・ボリュームのファイルを読む権限。",
    "SELECT はテーブル・ビューを読む権限。関数には使わない。",
    "正解。関数を呼び出すには EXECUTE 権限が必要。",
    "MODIFY はテーブルのデータを変更する権限。"
   ],
   "point": "関数を使う → EXECUTE"
  },
  {
   "id": "14-6",
   "sec": "S1",
   "q": "SQL UDF（CREATE FUNCTION … RETURN 式）が Python UDF より速くなりやすい理由として正しいものはどれですか？",
   "choices": [
    "SQL UDF は GPU で動くから",
    "SQL UDF は結果をキャッシュするから",
    "SQL UDF の式はクエリの中に展開され、Spark の最適化の対象になるから",
    "SQL UDF はドライバーだけで動くから"
   ],
   "answer": 2,
   "exp": [
    "GPU とは関係ない。",
    "結果を自動でキャッシュするわけではない。",
    "正解。SQL UDF の本体は SQL の式なので、クエリに埋め込まれて最適化される。",
    "分散して動く。"
   ],
   "point": "SQL UDF＝式として展開・最適化"
  },
  {
   "id": "14-7",
   "sec": "S1",
   "q": "1行の入力（例：注文）から、商品ごとに複数の行を作って「表」として返す関数を Python で作りたい。最も適したものはどれですか？",
   "choices": [
    "SQL UDF",
    "Python UDF",
    "Pandas UDF（Series → Series）",
    "Python UDTF（ユーザー定義テーブル関数）"
   ],
   "answer": 3,
   "exp": [
    "SQL UDF でも表を返す関数は作れるが、Python で作るという条件に合わない。",
    "ふつうの UDF は1行に対して1つの値を返す。",
    "Series → Series は行の数が変わらない。",
    "正解。UDTF は表（複数の行）を返す関数。"
   ],
   "point": "表を返す → UDTF"
  },
  {
   "id": "14-8",
   "sec": "S1",
   "q": "顧客ごとにデータをまとめ、pandas の DataFrame としてモデルを当てはめる処理を分散して行いたい。最も適した API はどれですか？",
   "choices": [
    "collect() してから for ループで処理",
    "@udf を付けた Python UDF",
    "SQL UDF",
    "groupBy(\"customer_id\").applyInPandas(関数, スキーマ)"
   ],
   "answer": 3,
   "exp": [
    "ドライバーに集めると分散処理にならず、メモリ不足の原因にもなる。",
    "1行ずつの処理で、グループ単位の処理には向かない。",
    "pandas の処理はできない。",
    "正解。applyInPandas はグループごとに pandas の DataFrame を受け取って処理し、分散して実行できる。"
   ],
   "point": "グループごとに pandas → applyInPandas"
  }
 ]
};
