window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["03"]={
 "no": "03",
 "title": "ファイルとメッセージの取り込み：Auto Loader・スキーマ進化・Kafka・Iceberg",
 "short": "Auto Loader と Kafka",
 "sec": "S2",
 "questions": [
  {
   "id": "03-1",
   "sec": "S2",
   "q": "クラウドストレージのフォルダに、毎日数万件の JSON ファイルが届き続けます。処理済みのファイルを自動で記録し、新しいファイルだけを取り込みたい。最も適切なものはどれですか？",
   "choices": [
    "ファイル名を手で管理するテーブルを作る",
    "Auto Loader（cloudFiles）でストリーミングとして読む",
    "毎日フォルダ全体を spark.read で読み、テーブルを上書きする",
    "OpenSharing で共有する"
   ],
   "answer": 1,
   "exp": [
    "自作は手間がかかり、ミスも起きやすい。",
    "正解。Auto Loader はチェックポイントに処理済みファイルを記録し、新しいファイルだけを取り込む。",
    "毎回全部を読むので、ファイルが増えるほど遅く高くなる。",
    "共有の仕組みで、取り込みではない。"
   ],
   "point": "新しいファイルだけ → Auto Loader"
  },
  {
   "id": "03-2",
   "sec": "S2",
   "q": "Auto Loader で JSON を取り込んだところ、数値や日付の列もすべて string 型になっていました。型も推論させたい場合の設定はどれですか？",
   "choices": [
    "cloudFiles.inferColumnTypes を true にする",
    "cloudFiles.schemaEvolutionMode を none にする",
    "trigger(availableNow=True) を付ける",
    "checkpointLocation を削除する"
   ],
   "answer": 0,
   "exp": [
    "正解。JSON・CSV は既定で全列を string として推論する。inferColumnTypes で型も推論する。",
    "新しい列を無視する設定で、型の推論とは関係ない。",
    "実行の仕方の設定。",
    "最初から取り込み直しになり、型の問題も解決しない。"
   ],
   "point": "JSON/CSV は既定で string → inferColumnTypes"
  },
  {
   "id": "03-3",
   "sec": "S2",
   "q": "Auto Loader の schemaEvolutionMode が既定（addNewColumns）のとき、ファイルに新しい列が現れました。どう動きますか？",
   "choices": [
    "新しい列の値は _rescued_data に入り、スキーマは変わらない",
    "テーブルが削除されて作り直される",
    "新しい列は自動的に無視され、止まらない",
    "ストリームが失敗して止まり、スキーマに新しい列が追加される。再開すると新しい列も取り込まれる"
   ],
   "answer": 3,
   "exp": [
    "それは rescue の動き。",
    "起こらない。",
    "それは none の動き。",
    "正解。addNewColumns は一度止まってスキーマを更新するのが正常な動き。自動再試行で再開できる。"
   ],
   "point": "addNewColumns＝一度止まって列を追加 → 再試行で再開"
  },
  {
   "id": "03-4",
   "sec": "S2",
   "q": "Auto Loader の取り込みを、新しい列が来ても止めたくありません。スキーマは固定のままにし、新しい列の値は失わずに保存したい。最も適切な schemaEvolutionMode はどれですか？",
   "choices": [
    "rescue",
    "addNewColumns",
    "failOnNewColumns",
    "none"
   ],
   "answer": 0,
   "exp": [
    "正解。rescue はスキーマを変えず、新しい列や合わない値を _rescued_data に入れて、止まらずに続ける。",
    "一度止まってスキーマが変わる。",
    "止まり、人が直すまで失敗のまま。",
    "止まらないが、新しい列の値は捨てられる。"
   ],
   "point": "止めない・固定・値は残す → rescue"
  },
  {
   "id": "03-5",
   "sec": "S2",
   "q": "_rescued_data 列について正しい説明はどれですか？",
   "choices": [
    "スキーマに合わない値や、スキーマにない列の値を、捨てずに保存する列",
    "削除された行を保存する列",
    "エクスペクテーションに違反した行の件数を記録する列",
    "Kafka のオフセットを保存する列"
   ],
   "answer": 0,
   "exp": [
    "正解。型が合わない値やスキーマにない列を JSON の形で保存し、後から調べられる。",
    "関係ない。",
    "品質の件数はイベントログに記録される。",
    "オフセットは offset 列やチェックポイントで管理する。"
   ],
   "point": "_rescued_data＝合わないデータの避難所"
  },
  {
   "id": "03-6",
   "sec": "S2",
   "q": "Auto Loader の取り込み元のフォルダに数百万のファイルがあり、ディレクトリの一覧に時間がかかって取り込みが遅れています。最も適切な改善はどれですか？",
   "choices": [
    "ファイル通知（ファイルイベント）モードを使う",
    "COPY INTO に切り替える",
    "毎回 spark.read で全件読む",
    "チェックポイントを削除する"
   ],
   "answer": 0,
   "exp": [
    "正解。ファイル通知モードは、ファイルが届いたという通知を受け取るので、大量のファイルを一覧せずに済む。",
    "COPY INTO は数千ファイル程度向きで、大量のファイルには向かない。",
    "さらに遅くなる。",
    "最初から取り込み直しになり、さらに遅くなる。"
   ],
   "point": "大量のファイル・一覧が遅い → ファイル通知"
  },
  {
   "id": "03-7",
   "sec": "S2",
   "q": "Auto Loader のストリームのチェックポイントを誤って削除し、同じ場所で再開しました。何が起こりますか？",
   "choices": [
    "処理済みの記録が失われ、フォルダ内のファイルを最初から取り込み直して重複する恐れがある",
    "何も起こらず、続きから取り込まれる",
    "テーブルが自動で削除される",
    "新しいファイルだけが取り込まれる"
   ],
   "answer": 0,
   "exp": [
    "正解。チェックポイントは処理済みの記録。消すと最初から取り込み直す。",
    "記録がないので続きからにはならない。",
    "起こらない。",
    "何が新しいかを判断する記録がない。"
   ],
   "point": "チェックポイントを消す＝最初から取り込み直し"
  },
  {
   "id": "03-8",
   "sec": "S2",
   "q": "1日1回だけ Auto Loader のジョブを動かし、その時点までに届いたファイルをすべて取り込んで終了させたい。正しい説明はどれですか？",
   "choices": [
    "trigger(availableNow=True) は毎回フォルダのすべてのファイルを読み直す",
    "連続モードで24時間動かすしかない",
    "trigger(availableNow=True) を使う。チェックポイントで前回の続きから処理し、終われば止まる",
    "ストリーミングは1日1回の実行には使えない"
   ],
   "answer": 2,
   "exp": [
    "チェックポイントで続きから処理するので、全部は読み直さない。",
    "コストが無駄にかかる。",
    "正解。availableNow はバッチのように終わるが、増分（続きから）で処理する。",
    "availableNow で定期実行できる。"
   ],
   "point": "availableNow＝続きから処理して止まる"
  },
  {
   "id": "03-9",
   "sec": "S2",
   "q": "Kafka から読み込んだ DataFrame の value 列に from_json を直接適用したところ、うまく解析できませんでした。最も考えられる原因と対処はどれですか？",
   "choices": [
    "Kafka のデータは JSON にできないので、CSV として読む",
    "value は binary 型なので、先に cast('string') で文字列にしてから from_json を適用する",
    "チェックポイントを削除する",
    "startingOffsets を latest にする"
   ],
   "answer": 1,
   "exp": [
    "JSON のメッセージは普通に解析できる。",
    "正解。Kafka の key・value はバイトの並び（binary）で届く。",
    "関係なく、重複の原因になる。",
    "読み始める位置の設定で、解析とは関係ない。"
   ],
   "point": "Kafka の value は binary → cast してから from_json"
  },
  {
   "id": "03-10",
   "sec": "S2",
   "q": "Kafka のストリームを startingOffsets = 'earliest' で開始し、しばらく動かしたあと停止しました。設定を 'latest' に変えて同じチェックポイントで再開すると、どこから読みますか？",
   "choices": [
    "最初（earliest）から読み直す",
    "最新（latest）のメッセージから",
    "チェックポイントに記録されたオフセットの続きから",
    "エラーで再開できない"
   ],
   "answer": 2,
   "exp": [
    "チェックポイントの続きから読む。",
    "チェックポイントがある場合は使われない。",
    "正解。startingOffsets は初回だけ使われる。チェックポイントがあればそこから続きを読む。",
    "再開できる。"
   ],
   "point": "startingOffsets は初回だけ。以降はチェックポイント"
  },
  {
   "id": "03-11",
   "sec": "S2",
   "q": "Kafka の保持期間は7日です。Bronze を作り直すために完全更新をかけると、どうなりますか？",
   "choices": [
    "Kafka は過去のメッセージを永久に保持しているので問題ない",
    "Kafka から消えた7日より前のメッセージは読めず、そのデータを失う",
    "Delta のタイムトラベルで Kafka のデータが戻る",
    "完全更新は差分だけを処理するので影響はない"
   ],
   "answer": 1,
   "exp": [
    "保持期間を過ぎると消える。",
    "正解。保持期間を過ぎたメッセージは消えている。だから Bronze に早めに保存し、完全更新を避ける。",
    "Kafka 側のデータは戻らない。",
    "完全更新は全部の作り直し。"
   ],
   "point": "保持期間のあるソース → Bronze に保存し、完全更新を避ける"
  },
  {
   "id": "03-12",
   "sec": "S2",
   "q": "Azure Event Hubs のデータを Databricks のストリーミングで読みたい。最も簡単な方法はどれですか？",
   "choices": [
    "Event Hubs のデータを CSV に書き出して Auto Loader で読む",
    "Event Hubs の Kafka 互換エンドポイントを使い、kafka 形式として読む",
    "Lakehouse Federation で接続する",
    "OpenSharing で共有してもらう"
   ],
   "answer": 1,
   "exp": [
    "手間が増え、リアルタイム性も落ちる。",
    "正解。Event Hubs は Kafka と同じプロトコルで話せるので、kafka のコネクタで読める。",
    "データベースを検索する機能で、メッセージバスには使わない。",
    "共有の仕組みで、Event Hubs とは関係ない。"
   ],
   "point": "Event Hubs → Kafka 互換で読める"
  },
  {
   "id": "03-13",
   "sec": "S2",
   "q": "契約書の PDF ファイルがフォルダに届き続けます。ファイルの中身を丸ごとテーブルに増分で取り込み、後で AI 関数で解析したい。最も適切な読み方はどれですか？",
   "choices": [
    "Kafka で読む",
    "PDF は Databricks では扱えない",
    "Auto Loader で cloudFiles.format を binaryFile にし、pathGlobFilter で *.pdf にしぼる",
    "PDF を CSV として読む"
   ],
   "answer": 2,
   "exp": [
    "ファイルの取り込みではない。",
    "binaryFile で扱える。",
    "正解。binaryFile 形式は1ファイル＝1行で、content 列に中身が入る。Auto Loader と組み合わせて増分で取り込める。",
    "PDF はテキストの表ではないので読めない。"
   ],
   "point": "画像・PDF → binaryFile（content 列）"
  },
  {
   "id": "03-14",
   "sec": "S2",
   "q": "Databricks で作った Delta テーブルを、Iceberg に対応した外部のクエリエンジンからも、データをコピーせずに読ませたい。最も適切なものはどれですか？",
   "choices": [
    "Delta テーブルで Iceberg としても読める設定（UniForm）を有効にする",
    "Parquet で書き出して渡す",
    "Lakeflow Connect を使う",
    "毎日 Iceberg 形式のコピーを作る"
   ],
   "answer": 0,
   "exp": [
    "正解。UniForm は Delta のまま Iceberg のメタデータも作るので、Iceberg のエンジンから読める。コピーは不要。",
    "履歴や更新の情報がなく、毎回書き出す手間もかかる。",
    "取り込みの機能で、外部へ読ませる機能ではない。",
    "コピーを作ると、手間がかかり、ずれも起きる。"
   ],
   "point": "Delta を Iceberg エンジンにも → UniForm"
  },
  {
   "id": "03-15",
   "sec": "S2",
   "q": "Delta Lake と Apache Iceberg について正しい説明はどれですか？",
   "choices": [
    "どちらも Parquet のデータファイルに、変更の記録（ログやメタデータ）を組み合わせたテーブル形式で、更新・削除・タイムトラベルができる",
    "Delta は Parquet を使わない",
    "Iceberg は Unity Catalog では管理できない",
    "Iceberg は更新や削除ができない"
   ],
   "answer": 0,
   "exp": [
    "正解。どちらも Parquet＋目次。目次（ログ・メタデータ）の書き方がちがう。",
    "Delta のデータファイルは Parquet。",
    "マネージド Iceberg テーブルとして UC で管理できる。",
    "Iceberg も更新・削除ができる。"
   ],
   "point": "Delta も Iceberg も Parquet＋目次"
  },
  {
   "id": "03-16",
   "sec": "S2",
   "q": "何百万ものファイルが継続的に届き、スキーマも時々変わります。COPY INTO と Auto Loader のどちらが適切ですか？",
   "choices": [
    "Auto Loader。大量のファイルの増分取り込みとスキーマ進化に強い",
    "read_files をストリームなしで毎回実行する",
    "COPY INTO。大量のファイルに最も向いている",
    "どちらも使えないので、手作業で取り込む"
   ],
   "answer": 0,
   "exp": [
    "正解。Auto Loader は数百万ファイルでも効率よく増分で取り込み、スキーマの推論・進化・rescue に対応する。",
    "毎回全部を読むバッチになる。",
    "COPY INTO は数千ファイル程度向き。",
    "Auto Loader で対応できる。"
   ],
   "point": "大量・継続・スキーマ変化 → Auto Loader"
  }
 ]
};
