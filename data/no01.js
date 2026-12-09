window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["01"]={
 "no": "01",
 "title": "試験の全体像・新旧の名前・レイクハウスの地図",
 "short": "試験の全体像と地図",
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
    "正解。APPLY CHANGES は AUTO CDC API になった。Lakeflow Pipelines で CDC（変更データ）を反映し、SCD タイプ1・2 を作れる。",
    "COPY INTO はファイルを一度だけ取り込む SQL コマンド。CDC の API ではない。",
    "MERGE INTO は Delta Lake の SQL 文で、名前が変わったわけではない。APPLY CHANGES の新しい名前ではない。",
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
    "データの取り込みと取得は 12%。",
    "コストとパフォーマンスの最適化は 15% で2番目。大きいが最大ではない。",
    "デバッグとデプロイは 10%。",
    "正解。S1「PythonとSQLによるデータ処理コードの開発」が 23% で最大。パイプライン・ストリーミング・ジョブ・テストなどを含む。"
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
    "Lakehouse Federation は外部のデータベースを、コピーせずに Databricks から検索する機能。社外へ共有する方向ではない。",
    "Lakeflow Connect は業務データベースや SaaS からデータを取り込む機能。",
    "Git フォルダ（旧 Repos）はコードを GitHub などとつなぐ機能。データ共有ではない。"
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
    "BI ツールが見るのは、ふつうは集計済みの Gold 層。Bronze は生データなので直接見せる用途ではない。",
    "どの層でも Unity Catalog での権限管理は必要。生データは個人情報を含むことも多い。",
    "生データを残すと保存量はむしろ増える。料金を最小にすることが目的ではない。"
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
    "正解。Lakeflow Connect は SQL Server・MySQL・PostgreSQL から CDC（削除も含む）をマネージドで取り込める。試験ガイドの例題と同じパターン。",
    "OpenSharing は Databricks のデータを共有する仕組みで、業務の PostgreSQL から取り込む機能ではない。",
    "毎晩の全件読み込みは「継続的」でも「変更だけ」でもなく、削除の反映も難しい。コードも運用も増える。",
    "CSV に書き出す手間が増え、削除などの変更を正しく扱うのも難しい。最小限のコードにならない。"
   ],
   "point": "「最小限のコード」「マネージド」→ おまかせ機能が正解になりやすい"
  },
  {
   "id": "01-7",
   "sec": "ALL",
   "q": "プロ試験の問題の特徴として、最も当てはまるものはどれですか？",
   "choices": [
    "機能の名前を答える一問一答が中心",
    "コストや遅延などの条件があるシナリオで、最適な方法を選ぶ問題が多い",
    "選択肢がなく、記述式で答える",
    "コードを手で書いて提出する問題が中心"
   ],
   "answer": 1,
   "exp": [
    "名前を問うだけの問題はアソシエイトより少ない。プロは条件を読んで判断する問題が中心。",
    "正解。遅延・コスト・運用の手間・セキュリティなどの条件をもとに、一番よい方法を選ぶシナリオ型の問題が多い。",
    "試験は選択式で、記述式の問題はない。",
    "試験はすべて選択式（multiple choice）。コードを書いて提出することはない。ただしコードを読む問題は出る。"
   ],
   "point": "プロ＝「この条件なら、どれが一番よいか」"
  },
  {
   "id": "01-8",
   "sec": "ALL",
   "q": "「dev・staging・prod の3つの環境に、同じジョブとパイプラインを、Git で管理しながら同じようにデプロイしたい」。キーワードから最初に思い浮かべるべきものはどれですか？",
   "choices": [
    "全環境で1つのワークスペースを共有する",
    "ノートブックを1つずつエクスポートしてインポートする",
    "Declarative Automation Bundles（databricks.yml とターゲットごとの上書き）",
    "各環境の画面で手作業で作り直す"
   ],
   "answer": 2,
   "exp": [
    "環境を1つにまとめると、開発中の変更が本番に影響してしまう。環境を分ける目的に反する。",
    "ノートブックだけを移しても、ジョブやパイプラインの設定は移らない。手作業も多い。",
    "正解。databricks.yml にリソースとターゲット（dev/stg/prod）ごとの設定を書き、`databricks bundle deploy -t <ターゲット>` で同じものを届けられる。",
    "手作業は環境ごとに差が出やすく、CI/CD にも組み込めない。"
   ],
   "point": "複数環境に同じものを＝Bundles（旧 DABs）"
  }
 ]
};
