window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["06"]={
 "no": "06",
 "title": "外部データとつなぐ：Lakeflow Connect と Lakehouse Federation",
 "short": "Lakeflow Connect と Federation",
 "sec": "S2",
 "questions": [
  {
   "id": "06-1",
   "sec": "S2",
   "q": "データエンジニアが、業務用 PostgreSQL データベースの挿入・更新・削除の変更イベントを、最小限のカスタムコードで継続的にレイクハウスへ複製する必要があります。どの方法が適切ですか？",
   "choices": [
    "OpenSharing で PostgreSQL のテーブルを直接共有する",
    "Lakeflow Connect の PostgreSQL 用マネージドコネクタで CDC を取り込む",
    "毎晩 JDBC で全件を読み込み、ターゲットテーブルを上書きする",
    "データベースを CSV でクラウドストレージに書き出し、Auto Loader で取り込む"
   ],
   "answer": 1,
   "exp": [
    "OpenSharing は Databricks のデータを共有する仕組み。業務 DB から取り込む機能ではない。",
    "正解。Lakeflow Connect は SQL Server・MySQL・PostgreSQL から、削除も含めた CDC を最小限のコードで取り込める。試験ガイドの例題。",
    "全件の上書きは継続的でなく、削除の反映も難しく、DB にも負担がかかる。",
    "CSV の書き出しは手間が増え、削除がわからない。"
   ],
   "point": "業務 DB の CDC・最小限のコード → Lakeflow Connect"
  },
  {
   "id": "06-2",
   "sec": "S2",
   "q": "Lakeflow Connect でデータベースから取り込む構成で、ソースのログから変更を継続的に読み取り、ステージング用のボリュームに置く役割を持つのはどれですか？",
   "choices": [
    "SQL ウェアハウス",
    "Git フォルダ",
    "取り込みパイプライン",
    "取り込みゲートウェイ"
   ],
   "answer": 3,
   "exp": [
    "SQL ウェアハウスは SQL の分析用のコンピュートで、取り込みとは関係ない。",
    "Git フォルダはコードの管理用。",
    "取り込みパイプラインは、ステージングされた変更をストリーミングテーブルに反映する役。",
    "正解。取り込みゲートウェイはソース DB のログから変更を読み続け、ステージングに置く。ログの取りこぼしを防ぐため常に動かす。"
   ],
   "point": "ゲートウェイ＝取り出して置く（常時）、パイプライン＝反映する"
  },
  {
   "id": "06-3",
   "sec": "S2",
   "q": "SQL Server から Lakeflow Connect で変更を取り込むために、ソース側で必要な準備として正しいものはどれですか？",
   "choices": [
    "特に準備は不要で、Databricks の設定だけで完結する",
    "Databricks 側で Auto Loader のスキーマ進化を rescue にする",
    "SQL Server のテーブルをすべて CSV に書き出す",
    "SQL Server で CDC または Change Tracking を有効にする"
   ],
   "answer": 3,
   "exp": [
    "ソース DB 側の設定や権限の準備が必要。",
    "Auto Loader の設定は、DB からの CDC 取り込みには関係ない。",
    "CSV の書き出しは不要。Lakeflow Connect は DB から直接変更を読む。",
    "正解。SQL Server では CDC または Change Tracking を有効にして、変更を追跡できるようにする必要がある。"
   ],
   "point": "SQL Server＝CDC / Change Tracking、MySQL＝binlog、PostgreSQL＝論理レプリケーション"
  },
  {
   "id": "06-4",
   "sec": "S2",
   "q": "MySQL から Lakeflow Connect で CDC を取り込みます。ソース側で必要になる仕組みはどれですか？",
   "choices": [
    "バイナリログ（binlog）を行の形式で出力する",
    "Delta の deletion vectors を有効にする",
    "Change Data Feed を有効にする",
    "論理レプリケーションのパブリケーションを作る"
   ],
   "answer": 0,
   "exp": [
    "正解。MySQL の変更はバイナリログ（binlog）から読み取る。行（ROW）形式が必要。",
    "deletion vectors は Delta テーブルの機能。",
    "Change Data Feed は Delta テーブルの機能で、MySQL の設定ではない。",
    "論理レプリケーションは PostgreSQL の仕組み。"
   ],
   "point": "MySQL＝binlog"
  },
  {
   "id": "06-5",
   "sec": "S2",
   "q": "Lakeflow Connect の取り込みゲートウェイを、コスト削減のため夜間だけ動かすことにしました。どんなリスクがありますか？",
   "choices": [
    "止まっている間にソース DB のログが削除されると、変更を取りこぼす可能性がある",
    "取り込みパイプラインがサーバーレスでなくなる",
    "特にリスクはない",
    "テーブルの権限が消える"
   ],
   "answer": 0,
   "exp": [
    "正解。DB のログは一定期間で消えることがある。ゲートウェイが止まっている間に消えると、その変更は取りこぼされる。ゲートウェイは常に動かすのが基本。",
    "パイプラインのコンピュートの種類は、ゲートウェイの停止とは関係ない。",
    "ゲートウェイを止めるとログの読み取りが止まる。リスクはある。",
    "権限は Unity Catalog で管理され、ゲートウェイの停止で消えることはない。"
   ],
   "point": "ゲートウェイは止めない（ログの取りこぼし防止）"
  },
  {
   "id": "06-6",
   "sec": "S2",
   "q": "業務データベースに対して、分析用の重い集計クエリを直接何度も実行することの問題として、最も適切なものはどれですか？",
   "choices": [
    "Unity Catalog の権限が使えなくなる",
    "業務データベースは集計ができない",
    "集計の結果が必ず間違う",
    "業務の処理（注文の受付など）が遅くなるなど、本番のシステムに悪影響が出るおそれがある"
   ],
   "answer": 3,
   "exp": [
    "権限の話ではない。",
    "集計はできるが、大量のデータの集計は得意ではない。",
    "結果が間違うわけではない。問題は性能と負荷。",
    "正解。業務 DB は1件ずつの読み書きに最適化されている。重い分析をかけると本業の処理が遅くなる。だから分析基盤にコピーして分析する。"
   ],
   "point": "業務 DB に重い分析をかけない → 分析基盤へ取り込む"
  },
  {
   "id": "06-7",
   "sec": "S2",
   "q": "Lakeflow Connect で取り込んだテーブルについて正しいものはどれですか？",
   "choices": [
    "Unity Catalog の外に保存され、権限管理ができない",
    "Unity Catalog のストリーミングテーブルとして作られ、SCD タイプ1（既定）やタイプ2の履歴も設定できる",
    "取り込み先は CSV ファイルになる",
    "毎回すべてのデータが上書きされる"
   ],
   "answer": 1,
   "exp": [
    "取り込み先は Unity Catalog のテーブルで、権限やリネージを管理できる。",
    "正解。取り込み先はストリーミングテーブル。既定は SCD タイプ1で、履歴を残すタイプ2の設定もできる。",
    "取り込み先は Delta のテーブル。",
    "変更だけを継続的に反映する。毎回の全件上書きではない。"
   ],
   "point": "Lakeflow Connect の取り込み先＝UC のストリーミングテーブル（SCD 1/2）"
  },
  {
   "id": "06-8",
   "sec": "S2",
   "q": "Salesforce の顧客・商談データを、自分でコードを書かずに定期的に Databricks に取り込みたい。最も適切なものはどれですか？",
   "choices": [
    "Auto Loader の binaryFile 形式",
    "Structured Streaming の Kafka ソース",
    "Lakeflow Connect の Salesforce コネクタ",
    "COPY INTO"
   ],
   "answer": 2,
   "exp": [
    "binaryFile はストレージ上のファイルを読む形式。SaaS からは取り込めない。",
    "Salesforce は Kafka ではない。",
    "正解。Lakeflow Connect には Salesforce などの SaaS 向けマネージドコネクタがあり、コードなしで取り込める。",
    "COPY INTO はストレージ上のファイル用。"
   ],
   "point": "SaaS も Lakeflow Connect のマネージドコネクタ"
  },
  {
   "id": "06-9",
   "sec": "S2",
   "q": "外部の MySQL データベースのテーブルを、データをコピーせずに Unity Catalog から SQL で検索できるようにしたい。正しい手順はどれですか？",
   "choices": [
    "MySQL のデータを CSV にして COPY INTO で取り込む",
    "OpenSharing の共有を作る",
    "CREATE CONNECTION で接続を作り、CREATE FOREIGN CATALOG でカタログとして登録し、GRANT で権限を付ける",
    "Auto Loader で MySQL のテーブルを読み込む"
   ],
   "answer": 2,
   "exp": [
    "CSV 経由はコピーを作ることになり、要件に反する。",
    "OpenSharing は Databricks のデータを外に共有する仕組みで、外の DB を検索する機能ではない。",
    "正解。Lakehouse Federation は、接続（認証情報を含む）→ 外部カタログ → Unity Catalog の権限、の順に設定する。",
    "Auto Loader はクラウドストレージのファイルを取り込む機能。DB は読めないし、コピーになる。"
   ],
   "point": "Federation＝CONNECTION → FOREIGN CATALOG → GRANT"
  },
  {
   "id": "06-10",
   "sec": "S2",
   "q": "Lakehouse Federation で、analysts グループに外部 PostgreSQL のデータを見せています。セキュリティの観点で最も適切な設計はどれですか？",
   "choices": [
    "接続には管理者権限を持つ DB ユーザーを使い、UC の権限は付けない",
    "外部カタログには権限を付けられないので、誰でも見られる状態にする",
    "接続には読み取り専用で必要な範囲だけ見られる DB ユーザーを使い、パスワードはシークレットに保存し、UC の GRANT で見せる人を絞る",
    "全員に PostgreSQL のパスワードを配る"
   ],
   "answer": 2,
   "exp": [
    "接続の認証情報は全利用者で共有される。管理者ユーザーを使うと、見せすぎ・誤操作のリスクがある。",
    "外部カタログにも USE CATALOG・SELECT などの権限を付けられる。",
    "正解。外部 DB へは接続の認証情報で問い合わせるため、その DB ユーザーを最小権限にする。だれに見せるかは Unity Catalog の権限で管理し、パスワードはシークレットに置く。",
    "パスワードを配るのは管理できず危険。"
   ],
   "point": "接続の DB ユーザーは最小権限＋UC の GRANT で絞る"
  },
  {
   "id": "06-11",
   "sec": "S2",
   "q": "Lakehouse Federation より、Lakeflow Connect などで取り込むほうが適している場面はどれですか？",
   "choices": [
    "移行の前に、外部のデータを試しに少しだけ参照したい",
    "毎日大量のデータを集計し、履歴も残し、業務 DB への負荷も抑えたい",
    "コピーを作らずに、常に最新の値を確認したい",
    "たまにしか見ない小さなマスタテーブルを参照したい"
   ],
   "answer": 1,
   "exp": [
    "試しに使うのは Federation が向いている。",
    "正解。大量の集計・速さ・履歴・業務 DB の負荷を考えると、データを取り込んで Delta で処理するほうがよい。",
    "コピーなしで最新を見るのは Federation の強み。",
    "たまに見る小さなテーブルは Federation で十分。"
   ],
   "point": "重い分析・履歴・負荷軽減 → 取り込み"
  },
  {
   "id": "06-12",
   "sec": "S2",
   "q": "Lakehouse Federation の「プッシュダウン」の説明として正しいものはどれですか？",
   "choices": [
    "WHERE 条件や必要な列の選択などを外部 DB 側で実行し、必要なデータだけを返してもらう",
    "外部 DB のデータをすべて Databricks に持ってきてから絞り込む",
    "外部 DB のパスワードを自動で変更する",
    "外部 DB にデータを書き込む"
   ],
   "answer": 0,
   "exp": [
    "正解。フィルタや列の選択などを外部 DB に押し付けて実行するので、ネットワークの転送量が少なくなる。",
    "全件を持ってくるのではなく、できる処理は相手に任せる。",
    "パスワードの管理とは関係ない。",
    "Federation の外部カタログは基本的に読み取り専用。"
   ],
   "point": "プッシュダウン＝相手側で絞ってもらう"
  },
  {
   "id": "06-13",
   "sec": "S2",
   "q": "外部カタログ（FOREIGN CATALOG）を作るために、ユーザーが接続に対して必要とする権限はどれですか？",
   "choices": [
    "EXECUTE（関数に対して）",
    "CREATE SHARE",
    "CREATE FOREIGN CATALOG（接続に対して）",
    "MODIFY（テーブルに対して）"
   ],
   "answer": 2,
   "exp": [
    "EXECUTE は関数を実行する権限。",
    "CREATE SHARE は OpenSharing の共有を作る権限。",
    "正解。接続に対する CREATE FOREIGN CATALOG（または所有者であること）で、その接続を使った外部カタログを作れる。",
    "MODIFY はテーブルへの書き込みの権限で、外部カタログの作成とは関係ない。"
   ],
   "point": "接続 → CREATE FOREIGN CATALOG / USE CONNECTION"
  },
  {
   "id": "06-14",
   "sec": "S2",
   "q": "Lakehouse Federation で検索するたびに、業務用の外部 DB に負荷がかかることが問題になってきました。よく使うテーブルについて、Databricks 側でできる対策として適切なものはどれですか？",
   "choices": [
    "接続のパスワードを毎日変える",
    "外部テーブルを元にマテリアライズドビューを作り、結果を保存して定期的に更新する",
    "毎回 SELECT * で全件を読む",
    "外部カタログの権限をすべて削除する"
   ],
   "answer": 1,
   "exp": [
    "パスワードの変更は負荷とは関係ない。",
    "正解。MV に結果を保存すれば、利用者は MV を読むので外部 DB への問い合わせが減る。更新のときだけ外部 DB を読む。",
    "全件読み込みはさらに負荷を増やす。",
    "権限を消すと誰も使えなくなるだけで、対策にならない。"
   ],
   "point": "よく使う外部データ → MV でキャッシュ、または取り込みに切り替え"
  },
  {
   "id": "06-15",
   "sec": "S2",
   "q": "Hive メタストアや AWS Glue のカタログにあるテーブルを、Unity Catalog でまとめて管理したい（移行の途中で）。関係する機能として最も適切なものはどれですか？",
   "choices": [
    "カタログフェデレーション（カタログの連携）",
    "Lakeflow Jobs の For Each",
    "Auto Loader のファイル通知",
    "Change Data Feed"
   ],
   "answer": 0,
   "exp": [
    "正解。Lakehouse Federation には DB へのクエリ連携のほかに、Hive メタストアや Glue などのカタログを連携して UC で管理する仕組みがある。",
    "For Each はジョブの繰り返し処理。",
    "ファイル通知はファイル取り込みの検出方法。",
    "CDF は Delta の変更を読む機能。"
   ],
   "point": "HMS / Glue の目録を UC で → カタログフェデレーション"
  },
  {
   "id": "06-16",
   "sec": "S2",
   "q": "Lakehouse Federation の外部カタログについて正しいものはどれですか？",
   "choices": [
    "データは Databricks のストレージにコピーされる",
    "必ず外部 DB への書き込みも可能になる",
    "利用者からは Unity Catalog の3階層の名前（カタログ.スキーマ.テーブル）で、ふつうのテーブルのように見える",
    "Unity Catalog の権限は使えない"
   ],
   "answer": 2,
   "exp": [
    "コピーはしない。その場で外部 DB に問い合わせる。",
    "外部カタログは基本的に読み取り専用。",
    "正解。外部カタログのテーブルは、UC の3階層の名前で参照でき、権限もふつうのテーブルと同じように付けられる。",
    "UC の権限（USE CATALOG・SELECT など）で管理できる。"
   ],
   "point": "外部カタログも UC の3階層・UC の権限"
  }
 ]
};
