window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["07"]={
 "no": "07",
 "title": "いろいろな形式とメッセージバス（Kafka など）・Iceberg",
 "short": "形式・Kafka・Iceberg",
 "sec": "S2",
 "questions": [
  {
   "id": "07-1",
   "sec": "S2",
   "q": "Structured Streaming で Kafka のトピックを読み込んだところ、value 列が読めないバイト列になっていました。JSON の各フィールドを列として取り出すには、どうしますか？",
   "choices": [
    "value 列はそのまま Gold 層に保存する",
    "トピックのパーティション数を増やす",
    "startingOffsets を latest に変える",
    "value を string にキャストしてから from_json でスキーマに沿って解析する"
   ],
   "answer": 3,
   "exp": [
    "バイト列のままでは分析に使えない。解析は Silver で行うのが一般的。",
    "パーティション数は並列度の話で、データの読み方は変わらない。",
    "startingOffsets は初回にどこから読むかの設定で、データの形式とは関係ない。",
    "正解。Kafka の key / value は binary で届く。cast(\"string\") で文字列にし、from_json（または parse_json で VARIANT）で解析する。"
   ],
   "point": "Kafka の value は binary → cast(string) ＋ from_json"
  },
  {
   "id": "07-2",
   "sec": "S2",
   "q": "Kafka トピックの保持期間は 7 日です。Lakeflow Pipelines の Bronze ストリーミングテーブルで取り込んでいます。後でパイプラインを作り直す（完全更新する）可能性に備えて、データを失わないための考え方として正しいものはどれですか？",
   "choices": [
    "Bronze テーブルにメッセージを保存しておき、Bronze の完全更新は避ける（必要なら完全更新を禁止する）",
    "パーティションを増やせば保持期間が延びる",
    "毎日 startingOffsets を earliest にして読み直す",
    "Kafka に常にすべての履歴が残るので、何もしなくてよい"
   ],
   "answer": 0,
   "exp": [
    "正解。Kafka から消えたデータは Bronze にしか残らない。Bronze を完全更新すると失われるので避ける。テーブルの設定で完全更新を禁止することもできる。",
    "パーティション数と保持期間は別の設定。",
    "earliest でも、保持期間を過ぎて消えたデータは読めない。毎回読み直すと重複も起きる。",
    "保持期間を過ぎたメッセージは消える。すべてが残るわけではない。"
   ],
   "point": "保持期間を過ぎると消える → Bronze に保存し、作り直しで消さない"
  },
  {
   "id": "07-3",
   "sec": "S2",
   "q": "Kafka を読むストリームで `startingOffsets = \"earliest\"` を指定しています。チェックポイントがある状態でストリームを再起動したとき、どこから読み始めますか？",
   "choices": [
    "一番新しいメッセージから",
    "ランダムな位置から",
    "チェックポイントに記録されたオフセットの続きから",
    "トピックの一番古いメッセージから"
   ],
   "answer": 2,
   "exp": [
    "latest を指定した初回の動き。",
    "読み始める位置は決まっている。",
    "正解。チェックポイントがあれば、そこに記録されたオフセットから続きを読む。startingOffsets は無視される。",
    "earliest が使われるのは、チェックポイントがない初回だけ。"
   ],
   "point": "startingOffsets は初回だけ。以降はチェックポイント"
  },
  {
   "id": "07-4",
   "sec": "S2",
   "q": "契約書の PDF ファイルがクラウドストレージに毎日届きます。ファイルの中身をそのまま Delta テーブルに増分で取り込み、後で AI 関数で解析したい。最も適切な方法はどれですか？",
   "choices": [
    "CSV として読み込む",
    "Parquet に変換してから COPY INTO する",
    "Auto Loader で cloudFiles.format を binaryFile にして取り込む",
    "Kafka のトピックに手作業で送る"
   ],
   "answer": 2,
   "exp": [
    "PDF は CSV ではないので正しく読めない。",
    "PDF を Parquet に変換する手間がかかり、目的に合わない。",
    "正解。binaryFile 形式はファイル1つを1行として、path・modificationTime・length・content（中身のバイト）を読む。Auto Loader と組み合わせれば増分で取り込める。",
    "手作業で Kafka に送るのは不要な手間。"
   ],
   "point": "画像・PDF → binaryFile（content 列）"
  },
  {
   "id": "07-5",
   "sec": "S2",
   "q": "Databricks で作った Delta テーブルを、社内の別の Iceberg 対応エンジンからも読めるようにしたい。データのコピーは作りたくありません。どうしますか？",
   "choices": [
    "Delta テーブルで Iceberg として読める設定（UniForm／Iceberg 互換）を有効にし、Unity Catalog の Iceberg REST カタログ経由で読ませる",
    "毎日 Iceberg 形式でデータを別にエクスポートする",
    "Parquet ファイルをメールで送る",
    "Delta は Iceberg のエンジンから絶対に読めないので諦める"
   ],
   "answer": 0,
   "exp": [
    "正解。UniForm（Iceberg として読める設定）で、Delta のデータに Iceberg のメタデータも作られ、コピーなしで Iceberg クライアントから読める。",
    "エクスポートはコピーを作ることになり、二重管理になる。",
    "手作業の受け渡しは安全でも効率的でもない。",
    "Iceberg として読める設定があるので、読ませることは可能。"
   ],
   "point": "Delta を Iceberg エンジンにも見せる → UniForm（コピー不要）"
  },
  {
   "id": "07-6",
   "sec": "S2",
   "q": "Kafka の用語「オフセット」の説明として正しいものはどれですか？",
   "choices": [
    "パーティションの中でのメッセージの番号（位置）",
    "メッセージを残しておく期間",
    "Kafka サーバーの住所",
    "トピックの名前"
   ],
   "answer": 0,
   "exp": [
    "正解。オフセットはパーティションの中の番号で、「何通目まで読んだか」を表す。チェックポイントに記録される。",
    "残しておく期間は保持期間（retention）。",
    "サーバーの住所は bootstrap.servers で指定する。",
    "トピックはメッセージの種類ごとの入れ物。"
   ],
   "point": "オフセット＝何通目まで読んだか"
  },
  {
   "id": "07-7",
   "sec": "S2",
   "q": "Azure Event Hubs のデータを Databricks の Structured Streaming で読む方法として、正しいものはどれですか？",
   "choices": [
    "Event Hubs は Databricks から読めない",
    "Event Hubs の Kafka 互換エンドポイントを使い、kafka 形式で読む",
    "binaryFile 形式で読む",
    "COPY INTO で読む"
   ],
   "answer": 1,
   "exp": [
    "読める。",
    "正解。Event Hubs は Kafka のプロトコルで話せるエンドポイントを持っているので、Kafka のコネクタで読める。",
    "binaryFile はストレージ上のファイルを読む形式で、メッセージバスではない。",
    "COPY INTO はファイルの取り込み用で、メッセージバスは読めない。"
   ],
   "point": "Event Hubs＝Kafka 互換で読める"
  },
  {
   "id": "07-8",
   "sec": "S2",
   "q": "Parquet・Delta・Iceberg の説明として正しいものはどれですか？",
   "choices": [
    "Delta は Databricks の外では使えない独自のファイルである",
    "Delta と Iceberg は、どちらも Parquet などのデータファイルにメタデータ（目次）を加え、更新・削除・タイムトラベルを可能にするテーブル形式である",
    "Parquet は更新・削除・タイムトラベルができるテーブル形式である",
    "Iceberg は JSON をそのまま保存する形式である"
   ],
   "answer": 1,
   "exp": [
    "Delta Lake はオープンソースで、ほかのエンジンからも使える。",
    "正解。Delta はトランザクションログ、Iceberg はメタデータ（スナップショット）で、どちらも Parquet ファイルを管理する。",
    "Parquet は列指向のファイルで、単体ではトランザクションや履歴を持たない。",
    "Iceberg は主に Parquet などのファイルとメタデータで構成される。"
   ],
   "point": "Delta も Iceberg も「Parquet＋目次」"
  }
 ]
};
