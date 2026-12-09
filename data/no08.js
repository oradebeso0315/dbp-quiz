window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["08"]={
 "no": "08",
 "title": "Lakeflow Connect：業務データベースからの CDC 取り込み",
 "short": "Lakeflow Connect",
 "sec": "S2",
 "questions": [
  {
   "id": "08-1",
   "sec": "S2",
   "q": "データエンジニアが、業務用 PostgreSQL データベースの挿入・更新・削除の変更イベントを、最小限のカスタムコードで継続的にレイクハウスへ複製する必要があります。どの方法が適切ですか？",
   "choices": [
    "毎晩 JDBC で全件を読み込み、ターゲットテーブルを上書きする",
    "OpenSharing で PostgreSQL のテーブルを直接共有する",
    "Lakeflow Connect の PostgreSQL 用マネージドコネクタで CDC を取り込む",
    "データベースを CSV でクラウドストレージに書き出し、Auto Loader で取り込む"
   ],
   "answer": 2,
   "exp": [
    "全件の上書きは継続的でなく、削除の反映も難しく、DB にも負担がかかる。",
    "OpenSharing は Databricks のデータを共有する仕組み。業務 DB から取り込む機能ではない。",
    "正解。Lakeflow Connect は SQL Server・MySQL・PostgreSQL から、削除も含めた CDC を最小限のコードで取り込める。試験ガイドの例題。",
    "CSV の書き出しは手間が増え、削除がわからない。"
   ],
   "point": "業務 DB の CDC・最小限のコード → Lakeflow Connect"
  },
  {
   "id": "08-2",
   "sec": "S2",
   "q": "Lakeflow Connect でデータベースから取り込む構成で、ソースのログから変更を継続的に読み取り、ステージング用のボリュームに置く役割を持つのはどれですか？",
   "choices": [
    "取り込みパイプライン",
    "取り込みゲートウェイ",
    "Git フォルダ",
    "SQL ウェアハウス"
   ],
   "answer": 1,
   "exp": [
    "取り込みパイプラインは、ステージングされた変更をストリーミングテーブルに反映する役。",
    "正解。取り込みゲートウェイはソース DB のログから変更を読み続け、ステージングに置く。ログの取りこぼしを防ぐため常に動かす。",
    "Git フォルダはコードの管理用。",
    "SQL ウェアハウスは SQL の分析用のコンピュートで、取り込みとは関係ない。"
   ],
   "point": "ゲートウェイ＝取り出して置く（常時）、パイプライン＝反映する"
  },
  {
   "id": "08-3",
   "sec": "S2",
   "q": "SQL Server から Lakeflow Connect で変更を取り込むために、ソース側で必要な準備として正しいものはどれですか？",
   "choices": [
    "Databricks 側で Auto Loader のスキーマ進化を rescue にする",
    "SQL Server で CDC または Change Tracking を有効にする",
    "特に準備は不要で、Databricks の設定だけで完結する",
    "SQL Server のテーブルをすべて CSV に書き出す"
   ],
   "answer": 1,
   "exp": [
    "Auto Loader の設定は、DB からの CDC 取り込みには関係ない。",
    "正解。SQL Server では CDC または Change Tracking を有効にして、変更を追跡できるようにする必要がある。",
    "ソース DB 側の設定や権限の準備が必要。",
    "CSV の書き出しは不要。Lakeflow Connect は DB から直接変更を読む。"
   ],
   "point": "SQL Server＝CDC / Change Tracking、MySQL＝binlog、PostgreSQL＝論理レプリケーション"
  },
  {
   "id": "08-4",
   "sec": "S2",
   "q": "MySQL から Lakeflow Connect で CDC を取り込みます。ソース側で必要になる仕組みはどれですか？",
   "choices": [
    "Delta の deletion vectors を有効にする",
    "バイナリログ（binlog）を行の形式で出力する",
    "Change Data Feed を有効にする",
    "論理レプリケーションのパブリケーションを作る"
   ],
   "answer": 1,
   "exp": [
    "deletion vectors は Delta テーブルの機能。",
    "正解。MySQL の変更はバイナリログ（binlog）から読み取る。行（ROW）形式が必要。",
    "Change Data Feed は Delta テーブルの機能で、MySQL の設定ではない。",
    "論理レプリケーションは PostgreSQL の仕組み。"
   ],
   "point": "MySQL＝binlog"
  },
  {
   "id": "08-5",
   "sec": "S2",
   "q": "Lakeflow Connect の取り込みゲートウェイを、コスト削減のため夜間だけ動かすことにしました。どんなリスクがありますか？",
   "choices": [
    "テーブルの権限が消える",
    "止まっている間にソース DB のログが削除されると、変更を取りこぼす可能性がある",
    "特にリスクはない",
    "取り込みパイプラインがサーバーレスでなくなる"
   ],
   "answer": 1,
   "exp": [
    "権限は Unity Catalog で管理され、ゲートウェイの停止で消えることはない。",
    "正解。DB のログは一定期間で消えることがある。ゲートウェイが止まっている間に消えると、その変更は取りこぼされる。ゲートウェイは常に動かすのが基本。",
    "ゲートウェイを止めるとログの読み取りが止まる。リスクはある。",
    "パイプラインのコンピュートの種類は、ゲートウェイの停止とは関係ない。"
   ],
   "point": "ゲートウェイは止めない（ログの取りこぼし防止）"
  },
  {
   "id": "08-6",
   "sec": "S2",
   "q": "業務データベースに対して、分析用の重い集計クエリを直接何度も実行することの問題として、最も適切なものはどれですか？",
   "choices": [
    "Unity Catalog の権限が使えなくなる",
    "集計の結果が必ず間違う",
    "業務の処理（注文の受付など）が遅くなるなど、本番のシステムに悪影響が出るおそれがある",
    "業務データベースは集計ができない"
   ],
   "answer": 2,
   "exp": [
    "権限の話ではない。",
    "結果が間違うわけではない。問題は性能と負荷。",
    "正解。業務 DB は1件ずつの読み書きに最適化されている。重い分析をかけると本業の処理が遅くなる。だから分析基盤にコピーして分析する。",
    "集計はできるが、大量のデータの集計は得意ではない。"
   ],
   "point": "業務 DB に重い分析をかけない → 分析基盤へ取り込む"
  },
  {
   "id": "08-7",
   "sec": "S2",
   "q": "Lakeflow Connect で取り込んだテーブルについて正しいものはどれですか？",
   "choices": [
    "取り込み先は CSV ファイルになる",
    "毎回すべてのデータが上書きされる",
    "Unity Catalog の外に保存され、権限管理ができない",
    "Unity Catalog のストリーミングテーブルとして作られ、SCD タイプ1（既定）やタイプ2の履歴も設定できる"
   ],
   "answer": 3,
   "exp": [
    "取り込み先は Delta のテーブル。",
    "変更だけを継続的に反映する。毎回の全件上書きではない。",
    "取り込み先は Unity Catalog のテーブルで、権限やリネージを管理できる。",
    "正解。取り込み先はストリーミングテーブル。既定は SCD タイプ1で、履歴を残すタイプ2の設定もできる。"
   ],
   "point": "Lakeflow Connect の取り込み先＝UC のストリーミングテーブル（SCD 1/2）"
  },
  {
   "id": "08-8",
   "sec": "S2",
   "q": "Salesforce の顧客・商談データを、自分でコードを書かずに定期的に Databricks に取り込みたい。最も適切なものはどれですか？",
   "choices": [
    "COPY INTO",
    "Structured Streaming の Kafka ソース",
    "Lakeflow Connect の Salesforce コネクタ",
    "Auto Loader の binaryFile 形式"
   ],
   "answer": 2,
   "exp": [
    "COPY INTO はストレージ上のファイル用。",
    "Salesforce は Kafka ではない。",
    "正解。Lakeflow Connect には Salesforce などの SaaS 向けマネージドコネクタがあり、コードなしで取り込める。",
    "binaryFile はストレージ上のファイルを読む形式。SaaS からは取り込めない。"
   ],
   "point": "SaaS も Lakeflow Connect のマネージドコネクタ"
  }
 ]
};
