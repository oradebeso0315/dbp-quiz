window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["09"]={
 "no": "09",
 "title": "Lakehouse Federation：外部データベースをそのまま検索",
 "short": "Lakehouse Federation",
 "sec": "S2",
 "questions": [
  {
   "id": "09-1",
   "sec": "S2",
   "q": "外部の MySQL データベースのテーブルを、データをコピーせずに Unity Catalog から SQL で検索できるようにしたい。正しい手順はどれですか？",
   "choices": [
    "MySQL のデータを CSV にして COPY INTO で取り込む",
    "CREATE CONNECTION で接続を作り、CREATE FOREIGN CATALOG でカタログとして登録し、GRANT で権限を付ける",
    "OpenSharing の共有を作る",
    "Auto Loader で MySQL のテーブルを読み込む"
   ],
   "answer": 1,
   "exp": [
    "CSV 経由はコピーを作ることになり、要件に反する。",
    "正解。Lakehouse Federation は、接続（認証情報を含む）→ 外部カタログ → Unity Catalog の権限、の順に設定する。",
    "OpenSharing は Databricks のデータを外に共有する仕組みで、外の DB を検索する機能ではない。",
    "Auto Loader はクラウドストレージのファイルを取り込む機能。DB は読めないし、コピーになる。"
   ],
   "point": "Federation＝CONNECTION → FOREIGN CATALOG → GRANT"
  },
  {
   "id": "09-2",
   "sec": "S2",
   "q": "Lakehouse Federation で、analysts グループに外部 PostgreSQL のデータを見せています。セキュリティの観点で最も適切な設計はどれですか？",
   "choices": [
    "接続には管理者権限を持つ DB ユーザーを使い、UC の権限は付けない",
    "接続には読み取り専用で必要な範囲だけ見られる DB ユーザーを使い、パスワードはシークレットに保存し、UC の GRANT で見せる人を絞る",
    "外部カタログには権限を付けられないので、誰でも見られる状態にする",
    "全員に PostgreSQL のパスワードを配る"
   ],
   "answer": 1,
   "exp": [
    "接続の認証情報は全利用者で共有される。管理者ユーザーを使うと、見せすぎ・誤操作のリスクがある。",
    "正解。外部 DB へは接続の認証情報で問い合わせるため、その DB ユーザーを最小権限にする。だれに見せるかは Unity Catalog の権限で管理し、パスワードはシークレットに置く。",
    "外部カタログにも USE CATALOG・SELECT などの権限を付けられる。",
    "パスワードを配るのは管理できず危険。"
   ],
   "point": "接続の DB ユーザーは最小権限＋UC の GRANT で絞る"
  },
  {
   "id": "09-3",
   "sec": "S2",
   "q": "Lakehouse Federation より、Lakeflow Connect などで取り込むほうが適している場面はどれですか？",
   "choices": [
    "移行の前に、外部のデータを試しに少しだけ参照したい",
    "コピーを作らずに、常に最新の値を確認したい",
    "たまにしか見ない小さなマスタテーブルを参照したい",
    "毎日大量のデータを集計し、履歴も残し、業務 DB への負荷も抑えたい"
   ],
   "answer": 3,
   "exp": [
    "試しに使うのは Federation が向いている。",
    "コピーなしで最新を見るのは Federation の強み。",
    "たまに見る小さなテーブルは Federation で十分。",
    "正解。大量の集計・速さ・履歴・業務 DB の負荷を考えると、データを取り込んで Delta で処理するほうがよい。"
   ],
   "point": "重い分析・履歴・負荷軽減 → 取り込み"
  },
  {
   "id": "09-4",
   "sec": "S2",
   "q": "Lakehouse Federation の「プッシュダウン」の説明として正しいものはどれですか？",
   "choices": [
    "WHERE 条件や必要な列の選択などを外部 DB 側で実行し、必要なデータだけを返してもらう",
    "外部 DB にデータを書き込む",
    "外部 DB のデータをすべて Databricks に持ってきてから絞り込む",
    "外部 DB のパスワードを自動で変更する"
   ],
   "answer": 0,
   "exp": [
    "正解。フィルタや列の選択などを外部 DB に押し付けて実行するので、ネットワークの転送量が少なくなる。",
    "Federation の外部カタログは基本的に読み取り専用。",
    "全件を持ってくるのではなく、できる処理は相手に任せる。",
    "パスワードの管理とは関係ない。"
   ],
   "point": "プッシュダウン＝相手側で絞ってもらう"
  },
  {
   "id": "09-5",
   "sec": "S2",
   "q": "外部カタログ（FOREIGN CATALOG）を作るために、ユーザーが接続に対して必要とする権限はどれですか？",
   "choices": [
    "CREATE SHARE",
    "EXECUTE（関数に対して）",
    "CREATE FOREIGN CATALOG（接続に対して）",
    "MODIFY（テーブルに対して）"
   ],
   "answer": 2,
   "exp": [
    "CREATE SHARE は OpenSharing の共有を作る権限。",
    "EXECUTE は関数を実行する権限。",
    "正解。接続に対する CREATE FOREIGN CATALOG（または所有者であること）で、その接続を使った外部カタログを作れる。",
    "MODIFY はテーブルへの書き込みの権限で、外部カタログの作成とは関係ない。"
   ],
   "point": "接続 → CREATE FOREIGN CATALOG / USE CONNECTION"
  },
  {
   "id": "09-6",
   "sec": "S2",
   "q": "Lakehouse Federation で検索するたびに、業務用の外部 DB に負荷がかかることが問題になってきました。よく使うテーブルについて、Databricks 側でできる対策として適切なものはどれですか？",
   "choices": [
    "外部カタログの権限をすべて削除する",
    "毎回 SELECT * で全件を読む",
    "接続のパスワードを毎日変える",
    "外部テーブルを元にマテリアライズドビューを作り、結果を保存して定期的に更新する"
   ],
   "answer": 3,
   "exp": [
    "権限を消すと誰も使えなくなるだけで、対策にならない。",
    "全件読み込みはさらに負荷を増やす。",
    "パスワードの変更は負荷とは関係ない。",
    "正解。MV に結果を保存すれば、利用者は MV を読むので外部 DB への問い合わせが減る。更新のときだけ外部 DB を読む。"
   ],
   "point": "よく使う外部データ → MV でキャッシュ、または取り込みに切り替え"
  },
  {
   "id": "09-7",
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
   "id": "09-8",
   "sec": "S2",
   "q": "Lakehouse Federation の外部カタログについて正しいものはどれですか？",
   "choices": [
    "Unity Catalog の権限は使えない",
    "必ず外部 DB への書き込みも可能になる",
    "利用者からは Unity Catalog の3階層の名前（カタログ.スキーマ.テーブル）で、ふつうのテーブルのように見える",
    "データは Databricks のストレージにコピーされる"
   ],
   "answer": 2,
   "exp": [
    "UC の権限（USE CATALOG・SELECT など）で管理できる。",
    "外部カタログは基本的に読み取り専用。",
    "正解。外部カタログのテーブルは、UC の3階層の名前で参照でき、権限もふつうのテーブルと同じように付けられる。",
    "コピーはしない。その場で外部 DB に問い合わせる。"
   ],
   "point": "外部カタログも UC の3階層・UC の権限"
  }
 ]
};
