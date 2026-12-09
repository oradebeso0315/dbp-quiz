window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["05"]={
 "no": "05",
 "title": "変更データ：AUTO CDC・SCD タイプ1/2・Change Data Feed",
 "short": "AUTO CDC と Change Data Feed",
 "sec": "S1",
 "questions": [
  {
   "id": "05-1",
   "sec": "S1",
   "q": "業務データベースの変更明細（INSERT/UPDATE/DELETE）がストリーミングで届きます。ネットワークの都合で、同じキーの変更が順番どおりに届かないことがあります。Lakeflow Pipelines で、最も少ないコードで正しい最新状態のテーブルを作るにはどうしますか？",
   "choices": [
    "ストリーミングテーブルにそのまま追加し、後で手作業で直す",
    "AUTO CDC を使い、SEQUENCE BY に変更の順番を表す列を指定する",
    "foreachBatch で届いた順に MERGE する",
    "毎日すべてのデータを全件読み直して上書きする"
   ],
   "answer": 1,
   "exp": [
    "追加だけでは変更・削除が反映されず、最新の状態にならない。",
    "正解。AUTO CDC は SEQUENCE BY の列で変更を正しく並べ、KEYS ごとに最新の状態を反映する。順番の入れかわりや重複を宣言だけで扱える。",
    "届いた順に MERGE すると、順番が入れかわったときに古い値で上書きされたり、削除した行が復活したりする。",
    "全件の読み直しは時間とコストがかかり、変更の明細を活かせない。"
   ],
   "point": "順番の入れかわり → AUTO CDC の SEQUENCE BY"
  },
  {
   "id": "05-2",
   "sec": "S1",
   "q": "顧客マスタで、住所が変わったときに過去の住所も残し、「ある時点での住所」で売上を集計できるようにしたい。AUTO CDC でどう設定しますか？",
   "choices": [
    "ignore_null_updates = true だけを指定する",
    "stored_as_scd_type = 2",
    "apply_as_truncates を指定する",
    "stored_as_scd_type = 1"
   ],
   "answer": 1,
   "exp": [
    "NULL で上書きしない設定で、履歴を残す機能ではない。",
    "正解。タイプ2は古い行を閉じて新しい行を追加し、__START_AT / __END_AT で有効な期間を記録する。過去の時点の値が分かる。",
    "apply_as_truncates は表を空にする操作の反映で、タイプ1のみ。履歴とは関係ない。",
    "タイプ1は上書きなので、過去の住所は残らない。"
   ],
   "point": "履歴が必要 → SCD タイプ2"
  },
  {
   "id": "05-3",
   "sec": "S1",
   "q": "AUTO CDC で SCD タイプ2 のテーブルを作りました。各顧客の「現在の値」だけを取り出す条件として正しいものはどれですか？",
   "choices": [
    "__END_AT IS NULL",
    "_rescued_data IS NULL",
    "operation = 'INSERT'",
    "__START_AT IS NULL"
   ],
   "answer": 0,
   "exp": [
    "正解。__END_AT が NULL の行は、まだ閉じていない（いま有効な）行。",
    "_rescued_data は Auto Loader の列で、SCD とは関係ない。",
    "operation 列は通常 COLUMNS EXCEPT で除外する入力側の列で、現在の値の判定には使わない。",
    "__START_AT は行が有効になった時点で、通常は値が入っている。"
   ],
   "point": "タイプ2の現在の行＝__END_AT IS NULL"
  },
  {
   "id": "05-4",
   "sec": "S1",
   "q": "SCD タイプ2 で、`updated_at`（更新日時）だけが変わった変更のたびに新しい履歴行ができてしまい、行が無駄に増えています。どうすべきですか？",
   "choices": [
    "track_history_column_list（TRACK HISTORY ON）で、履歴を作る列を住所などに限定する",
    "apply_as_deletes を削除する",
    "SEQUENCE BY を削除する",
    "stored_as_scd_type を 1 にする"
   ],
   "answer": 0,
   "exp": [
    "正解。履歴を追跡する列を限定すると、それ以外の列（updated_at など）だけの変更では新しい履歴行を作らない。",
    "削除の扱いは行の増え方とは関係ない。",
    "SEQUENCE BY は順番を決める必須の設定。消すと正しく並べられない。",
    "タイプ1にすると履歴そのものがなくなり、住所の履歴も失う。"
   ],
   "point": "履歴にする列を絞る → track_history_column_list"
  },
  {
   "id": "05-5",
   "sec": "S1",
   "q": "AUTO CDC のターゲットとして正しいものはどれですか？",
   "choices": [
    "事前に作成したストリーミングテーブル",
    "マテリアライズドビュー",
    "外部の CSV ファイル",
    "一時ビュー"
   ],
   "answer": 0,
   "exp": [
    "正解。`CREATE OR REFRESH STREAMING TABLE`（Python では `dp.create_streaming_table`）でターゲットを作り、そこへ AUTO CDC フローで流し込む。",
    "MV は AUTO CDC のターゲットにはならない。",
    "CSV ファイルはターゲットにできない。",
    "一時ビューはデータを保存しないので、最新状態を保つターゲットにならない。"
   ],
   "point": "AUTO CDC のターゲット＝ストリーミングテーブル"
  },
  {
   "id": "05-6",
   "sec": "S1",
   "q": "業務システムからは変更の明細が届かず、毎日「全件のスナップショット」だけがストレージに置かれます。これを使って SCD タイプ2 の履歴を作りたい。何を使いますか？",
   "choices": [
    "Auto Loader の rescue モード",
    "COPY INTO",
    "Change Data Feed",
    "AUTO CDC FROM SNAPSHOT（create_auto_cdc_from_snapshot_flow）"
   ],
   "answer": 3,
   "exp": [
    "rescue はスキーマに合わないデータを保存する設定で、変更の検出はしない。",
    "COPY INTO はファイルの取り込みで、差分や履歴は作らない。",
    "CDF は Delta テーブルが自分の変更を出す機能。届いたスナップショットの差分を作るものではない。",
    "正解。スナップショットから前回との差を自動で見つけ、変更として SCD タイプ1・2 に反映できる。"
   ],
   "point": "スナップショットしかない → AUTO CDC FROM SNAPSHOT"
  },
  {
   "id": "05-7",
   "sec": "S1",
   "q": "「AUTO CDC」と「Change Data Feed（CDF）」の関係として正しいものはどれですか？",
   "choices": [
    "CDF は SCD タイプ2 を作るための専用機能",
    "同じ機能の新しい名前と古い名前",
    "どちらも Auto Loader のオプション",
    "AUTO CDC は届いた変更をテーブルに取り込む機能、CDF は Delta テーブルが自分の行の変更を外に出す機能"
   ],
   "answer": 3,
   "exp": [
    "SCD タイプ2 を作るのは AUTO CDC。CDF は変更を読む機能。",
    "AUTO CDC の古い名前は APPLY CHANGES。CDF は別の機能。",
    "どちらも Auto Loader のオプションではない。",
    "正解。向きが逆。AUTO CDC は変更を「取り込む」、CDF は Delta テーブルの変更を「出す」。CDF の出力を AUTO CDC の入力にすることもできる。"
   ],
   "point": "AUTO CDC＝取り込む／CDF＝出す（向きが逆）"
  },
  {
   "id": "05-8",
   "sec": "S1",
   "q": "CDC の明細には `operation` 列があり、'DELETE' の行は削除を表します。AUTO CDC でこの削除を反映するための指定はどれですか？",
   "choices": [
    "SEQUENCE BY operation",
    "KEYS (operation)",
    "COLUMNS * EXCEPT (id)",
    "APPLY AS DELETE WHEN operation = 'DELETE'"
   ],
   "answer": 3,
   "exp": [
    "SEQUENCE BY には順番を表す列を指定する。",
    "KEYS には主キー（同じものを判定する列）を指定する。operation ではない。",
    "主キーの id を除外すると、どの顧客か分からなくなる。除外するのは operation や seq などの補助的な列。",
    "正解。APPLY AS DELETE WHEN（Python では apply_as_deletes）で、どの行を削除として扱うかを指定する。"
   ],
   "point": "削除の反映 → APPLY AS DELETE WHEN"
  },
  {
   "id": "05-9",
   "sec": "S5",
   "q": "シルバーの customers テーブルでは毎日 UPDATE と DELETE が発生します。ゴールドのテーブルを、毎回全件を読み直さずに、変更分だけで効率よく更新したい。最も適切な方法はどれですか？",
   "choices": [
    "VACUUM を毎日実行する",
    "ふつうの readStream で customers を読む",
    "customers で Change Data Feed を有効にし、readChangeFeed で変更を読んで MERGE でゴールドに反映する",
    "毎回 customers を全件読み、ゴールドを作り直す"
   ],
   "answer": 2,
   "exp": [
    "古いファイルを消すだけで、下流の更新とは関係ない。",
    "ふつうの Delta のストリームは、元で UPDATE・DELETE があると止まる。",
    "正解。CDF で変更（追加・更新・削除）だけを取り出し、MERGE で下流に反映できる。",
    "動くが、毎回全件を読むので時間とコストがかかる。"
   ],
   "point": "変更分だけ下流へ → CDF＋MERGE"
  },
  {
   "id": "05-10",
   "sec": "S5",
   "q": "CDF で、ある行の price を 100 から 120 に UPDATE しました。変更データに現れる行として正しいものはどれですか？",
   "choices": [
    "何も記録されない",
    "_change_type = 'update' の1行だけ",
    "_change_type = 'update_preimage'（price=100）と 'update_postimage'（price=120）の2行",
    "_change_type = 'insert' の1行"
   ],
   "answer": 2,
   "exp": [
    "CDF が有効なら記録される。",
    "CDF には 'update' という種類はない。",
    "正解。更新は、変更前（preimage）と変更後（postimage）の2行で記録される。",
    "insert は追加された行。"
   ],
   "point": "更新＝preimage（前）＋postimage（後）"
  },
  {
   "id": "05-11",
   "sec": "S5",
   "q": "CDF の変更データを使って下流のテーブルを最新の状態に MERGE するとき、通常除外する _change_type はどれですか？",
   "choices": [
    "update_postimage",
    "update_preimage",
    "delete",
    "insert"
   ],
   "answer": 1,
   "exp": [
    "更新後の値なので、下流に反映する。",
    "正解。更新前の値は、下流を最新にするためには使わないので、ふつう除外する。",
    "削除された行なので、下流でも削除する。",
    "追加された行なので、下流にも追加する。"
   ],
   "point": "下流への反映では update_preimage を捨てる"
  },
  {
   "id": "05-12",
   "sec": "S5",
   "q": "UPDATE が発生する Delta テーブルを、ふつうの spark.readStream.table() で読むストリーミングジョブがエラーで停止しました。更新内容も下流に伝えたい場合、最も適切な対応はどれですか？",
   "choices": [
    "チェックポイントを削除して最初から読み直す",
    "skipChangeCommits を true にして更新を無視する",
    "Change Data Feed を有効にして、readChangeFeed = true で読む",
    "ストリーミングをやめて毎回全件を読む"
   ],
   "answer": 2,
   "exp": [
    "また同じ更新で止まり、データの重複も起きる。",
    "止まらなくはなるが、更新の内容は下流に伝わらない。",
    "正解。CDF なら更新・削除も変更として読める。",
    "動くが、効率が悪い。"
   ],
   "point": "UPDATE・DELETE も伝える → readChangeFeed"
  },
  {
   "id": "05-13",
   "sec": "S5",
   "q": "今日、あるテーブルで Change Data Feed を有効にしました。先月の変更を CDF で読むことはできますか？",
   "choices": [
    "できる。CDF は過去の変更もさかのぼって記録している",
    "OPTIMIZE すれば読める",
    "できない。CDF は有効にしたあとの変更だけを記録する",
    "VACUUM すれば読める"
   ],
   "answer": 2,
   "exp": [
    "過去にはさかのぼれない。",
    "関係ない。",
    "正解。有効にする前の変更は記録されていない。",
    "VACUUM は古いファイルを消すもので、むしろ読めるものが減る。"
   ],
   "point": "CDF は有効にしたあとだけ"
  },
  {
   "id": "05-14",
   "sec": "S5",
   "q": "SQL で、テーブル silver.customers のバージョン 10 以降の変更を読む書き方として正しいものはどれですか？",
   "choices": [
    "SELECT * FROM table_changes('silver.customers', 10)",
    "SELECT * FROM event_log('silver.customers')",
    "DESCRIBE HISTORY silver.customers",
    "SELECT * FROM silver.customers VERSION AS OF 10"
   ],
   "answer": 0,
   "exp": [
    "正解。table_changes で、指定したバージョンからの変更データを読める。",
    "パイプラインのイベントログを読む関数。",
    "操作の履歴の一覧で、行ごとの変更は読めない。",
    "これはバージョン 10 時点のテーブルの状態（タイムトラベル）で、変更データではない。"
   ],
   "point": "SQL で変更を読む → table_changes()"
  },
  {
   "id": "05-15",
   "sec": "S5",
   "q": "CDF の変更データに付く列のうち、変更が何番目のバージョンで起きたかを表すものはどれですか？",
   "choices": [
    "_rescued_data",
    "_commit_version",
    "_commit_timestamp",
    "_change_type"
   ],
   "answer": 1,
   "exp": [
    "Auto Loader のスキーマに合わないデータを入れる列で、CDF とは関係ない。",
    "正解。コミットのバージョン番号。",
    "変更が起きた時刻。",
    "変更の種類（insert など）。"
   ],
   "point": "_commit_version＝何番目のバージョンか"
  },
  {
   "id": "05-16",
   "sec": "S5",
   "q": "Change Data Feed の使いどころとして、適切でないものはどれですか？",
   "choices": [
    "ゴールドテーブルを変更分だけで増分更新する",
    "変更だけを外部のシステムに連携する",
    "テーブルの小さいファイルをまとめて読み込みを速くする",
    "いつ・どの行がどう変わったかを監査する"
   ],
   "answer": 2,
   "exp": [
    "適切。CDF の代表的な使い方。",
    "適切。変更だけを送れる。",
    "正解（適切でない）。小さいファイルをまとめるのは OPTIMIZE の役割。",
    "適切。変更の履歴を調べられる。"
   ],
   "point": "ファイルをまとめる＝OPTIMIZE（CDF ではない）"
  }
 ]
};
