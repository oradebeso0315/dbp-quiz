window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["01"]={
 "no": "01",
 "title": "試験の全体像・新旧の名前・レイクハウスの土台",
 "short": "試験の全体像と土台",
 "sec": "ALL",
 "questions": [
  {
   "id": "01-1",
   "sec": "ALL",
   "q": "アソシエイト試験で「Delta Live Tables（DLT）」と呼ばれていた機能は、プロ試験（2026年10月版）では主にどの名前で出題されますか？",
   "choices": [
    "Lakeflow Connect",
    "Lakeflow Jobs",
    "Lakeflow Pipelines（Spark Declarative Pipelines）",
    "Declarative Automation Bundles"
   ],
   "answer": 2,
   "exp": [
    "Lakeflow Connect は業務データベースや SaaS からデータを取り込む新しい機能。DLT の改名ではない。",
    "Lakeflow Jobs は旧 Workflows（ジョブ）の新しい名前。処理の順番やスケジュールを管理するもので、DLT ではない。",
    "正解。DLT は Lakeflow Pipelines（Lakeflow Spark Declarative Pipelines）になった。宣言的にパイプラインを作る機能。",
    "Declarative Automation Bundles は旧 Databricks Asset Bundles（DABs）。設定ファイルでリソースをデプロイする仕組み。"
   ],
   "point": "DLT → Lakeflow Pipelines、Workflows → Lakeflow Jobs、DABs → Declarative Automation Bundles"
  },
  {
   "id": "01-2",
   "sec": "ALL",
   "q": "「APPLY CHANGES」に相当する、試験ガイドで使われている新しい API の名前はどれですか？",
   "choices": [
    "AUTO CDC",
    "COPY INTO",
    "MERGE INTO",
    "Change Data Feed"
   ],
   "answer": 0,
   "exp": [
    "正解。APPLY CHANGES は AUTO CDC になった。Lakeflow Pipelines で CDC（変更データ）を反映し、SCD タイプ1・2 を作れる。",
    "COPY INTO はファイルを取り込む SQL コマンド。CDC の API ではない。",
    "MERGE INTO は Delta Lake の SQL 文で、名前が変わったわけではない。",
    "Change Data Feed（CDF）はテーブルの行レベルの変更を読み出す機能。名前は似ているが別物。"
   ],
   "point": "AUTO CDC（旧 APPLY CHANGES）と Change Data Feed は別物"
  },
  {
   "id": "01-3",
   "sec": "ALL",
   "q": "2026年10月9日版の試験ガイドで、配点が最も大きい分野はどれですか？",
   "choices": [
    "データの取り込みと取得",
    "コストとパフォーマンスの最適化",
    "デバッグとデプロイ",
    "PythonとSQLによるデータ処理コードの開発"
   ],
   "answer": 3,
   "exp": [
    "12%。",
    "15% で2番目。大きいが最大ではない。",
    "10%。",
    "正解。S1 が 23% で最大。パイプライン・ストリーミング・ジョブ・テストなどを含む。"
   ],
   "point": "S1 23% ＋ S5 15% で約4割"
  },
  {
   "id": "01-4",
   "sec": "ALL",
   "q": "組織の外の会社に、データをコピーして送らずに安全に共有したい。試験ガイドの名前で、使う機能はどれですか？",
   "choices": [
    "OpenSharing（旧 Delta Sharing）",
    "Lakehouse Federation",
    "Lakeflow Connect",
    "Git フォルダ"
   ],
   "answer": 0,
   "exp": [
    "正解。OpenSharing（旧 Delta Sharing）は、データをコピーせずに組織の外と共有する仕組み。",
    "外部のデータベースを、コピーせずに Databricks から検索する機能。社外へ共有する方向ではない。",
    "業務データベースや SaaS からデータを取り込む機能。",
    "コードを GitHub などとつなぐ機能。データ共有ではない。"
   ],
   "point": "外へ渡す＝OpenSharing、外を見に行く＝Federation、取り込む＝Lakeflow Connect"
  },
  {
   "id": "01-5",
   "sec": "ALL",
   "q": "メダリオンアーキテクチャで、Bronze 層に「生のまま」データを残しておく一番の理由はどれですか？",
   "choices": [
    "加工のロジックを直したとき、元のデータから処理をやり直せるようにするため",
    "BI ツールから直接見せるため",
    "権限設定を不要にするため",
    "保存の料金を最も安くするため"
   ],
   "answer": 0,
   "exp": [
    "正解。生のデータが残っていれば、Silver・Gold の作り方を変えたときに最初から作り直せる（再処理できる）。",
    "BI ツールが見るのは、ふつうは集計済みの Gold 層。",
    "どの層でも権限管理は必要。生データは個人情報を含むことも多い。",
    "生データを残すと保存量はむしろ増える。"
   ],
   "point": "Bronze＝やり直しのための保管庫"
  },
  {
   "id": "01-6",
   "sec": "ALL",
   "q": "問題文に「最小限のカスタムコードで、業務の PostgreSQL の変更（追加・更新・削除）を継続的に取り込みたい」とあります。最も適切な選択肢の方向性はどれですか？",
   "choices": [
    "Lakeflow Connect のマネージドコネクタで CDC を取り込む",
    "OpenSharing で PostgreSQL のテーブルを共有する",
    "毎晩 JDBC で全件を読み込み、テーブルを上書きする",
    "データベースを CSV で書き出し、Auto Loader で取り込む"
   ],
   "answer": 0,
   "exp": [
    "正解。Lakeflow Connect はデータベースからの CDC（削除も含む）をマネージドで取り込める。",
    "OpenSharing は Databricks のデータを共有する仕組みで、業務 DB から取り込む機能ではない。",
    "継続的でも変更だけでもなく、削除の反映も難しい。コードも運用も増える。",
    "書き出す手間が増え、削除などの変更を正しく扱うのも難しい。"
   ],
   "point": "「最小限のコード」「マネージド」→ おまかせ機能が正解になりやすい"
  },
  {
   "id": "01-7",
   "sec": "ALL",
   "q": "外部テーブル（external table）を DROP TABLE で削除しました。どうなりますか？",
   "choices": [
    "テーブルの定義（メタデータ）が消え、外部ロケーションのデータファイルは残る",
    "データファイルもすぐに完全に削除される",
    "カタログごと削除される",
    "何も消えない"
   ],
   "answer": 0,
   "exp": [
    "正解。外部テーブルはデータの場所を自分で管理しているので、DROP で消えるのは定義だけ。",
    "それはマネージドテーブルの動き（データも消える）。",
    "カタログは消えない。",
    "定義は消える。"
   ],
   "point": "外部 → DROP でもファイルは残る。マネージド → データも消える"
  },
  {
   "id": "01-8",
   "sec": "ALL",
   "q": "新しくテーブルを作ります。他のツールと同じファイルを共有する必要はなく、運用の手間をできるだけ減らしたい。最も適切なものはどれですか？",
   "choices": [
    "ボリュームに CSV のまま置いておく",
    "DBFS のルートに保存する",
    "外部テーブルとして、自分でパスを指定して作る",
    "Unity Catalog のマネージドテーブルとして作る"
   ],
   "answer": 3,
   "exp": [
    "表として使えず、型や品質の管理もできない。",
    "古いやり方で、Unity Catalog の管理下に入らない。",
    "外部はファイルの場所を自分で管理する必要があり、必要なとき以外は選ばない。",
    "正解。マネージドテーブルは置き場所を UC が管理し、予測最適化などの自動メンテナンスも効く。"
   ],
   "point": "特別な理由がなければマネージド"
  },
  {
   "id": "01-9",
   "sec": "ALL",
   "q": "Delta テーブルで VACUUM の保持期間を 0 時間にして実行した場合に起こりうる問題として、正しいものはどれですか？",
   "choices": [
    "テーブルのスキーマが変わる",
    "テーブルの最新データが消える",
    "何も起こらない",
    "過去のバージョンへのタイムトラベルができなくなり、実行中の読み取りやストリームが失敗する恐れがある"
   ],
   "answer": 3,
   "exp": [
    "スキーマは変わらない。",
    "VACUUM は使われていない古いファイルを消すもので、最新のデータは消さない。",
    "上記のような問題が起こりうるため、既定では短い保持期間は安全チェックで止められる。",
    "正解。古いファイルが消えるので、そのバージョンには戻れなくなる。まだ古いファイルを読んでいる処理も壊れうる。既定は7日。"
   ],
   "point": "VACUUM を短くすると、タイムトラベルの範囲も短くなる"
  },
  {
   "id": "01-10",
   "sec": "ALL",
   "q": "Unity Catalog で、テーブルを正しく指定する名前の形はどれですか？",
   "choices": [
    "schema.catalog.table",
    "workspace.table",
    "catalog.schema.table",
    "metastore.catalog.schema.table"
   ],
   "answer": 2,
   "exp": [
    "順番が逆。",
    "ワークスペース名は名前に入らない。",
    "正解。Unity Catalog は カタログ・スキーマ・テーブル の3階層で名前を付ける。",
    "メタストアは名前に含めない（リージョンに1つの一番上の入れ物）。"
   ],
   "point": "名前は catalog.schema.table"
  },
  {
   "id": "01-11",
   "sec": "ALL",
   "q": "毎晩1回動く本番のバッチジョブを、開発者が使っている汎用（all-purpose）クラスタで実行しています。コストを下げたい場合、最も適切な変更はどれですか？",
   "choices": [
    "汎用クラスタのノード数を増やす",
    "ジョブクラスタ、またはサーバーレスのジョブ計算に切り替える",
    "汎用クラスタを24時間起動したままにする",
    "SQL ウェアハウスで Python のジョブを動かす"
   ],
   "answer": 1,
   "exp": [
    "コストが増える。",
    "正解。ジョブクラスタは汎用より安く、ジョブの間だけ動く。サーバーレスなら起動待ちも管理もない。",
    "使っていない時間もコストがかかる。",
    "SQL ウェアハウスは SQL のための計算機。"
   ],
   "point": "本番ジョブを汎用クラスタで → ジョブ計算かサーバーレスへ"
  },
  {
   "id": "01-12",
   "sec": "ALL",
   "q": "ストリーミングのコードのまま、1日1回だけ起動して、その時点までに届いた分をすべて処理したら停止させたい。指定するトリガーはどれですか？",
   "choices": [
    "トリガーを指定しない",
    "trigger(processingTime='1 second')",
    "trigger(continuous='1 second')",
    "trigger(availableNow=True)"
   ],
   "answer": 3,
   "exp": [
    "既定ではマイクロバッチを続けて動き続ける。",
    "1秒ごとにマイクロバッチを動かし続ける。",
    "常に動く低遅延モード。",
    "正解。availableNow は届いている分をすべて処理して止まる。ジョブで定期実行すれば安く増分処理ができる。"
   ],
   "point": "届いた分だけ処理して止まる → availableNow"
  }
 ]
};
