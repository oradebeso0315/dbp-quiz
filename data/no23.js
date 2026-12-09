window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["23"]={
 "no": "23",
 "title": "Change Data Feed（CDF）で変更だけを下流へ",
 "short": "Change Data Feed",
 "sec": "S5",
 "questions": [
  {
   "id": "23-1",
   "sec": "S5",
   "q": "シルバーの customers テーブルでは毎日 UPDATE と DELETE が発生します。ゴールドのテーブルを、毎回全件を読み直さずに、変更分だけで効率よく更新したい。最も適切な方法はどれですか？",
   "choices": [
    "customers で Change Data Feed を有効にし、readChangeFeed で変更を読んで MERGE でゴールドに反映する",
    "VACUUM を毎日実行する",
    "ふつうの readStream で customers を読む",
    "毎回 customers を全件読み、ゴールドを作り直す"
   ],
   "answer": 0,
   "exp": [
    "正解。CDF で変更（追加・更新・削除）だけを取り出し、MERGE で下流に反映できる。",
    "古いファイルを消すだけで、下流の更新とは関係ない。",
    "ふつうの Delta のストリームは、元で UPDATE・DELETE があると止まる。",
    "動くが、毎回全件を読むので時間とコストがかかる。"
   ],
   "point": "変更分だけ下流へ → CDF＋MERGE"
  },
  {
   "id": "23-2",
   "sec": "S5",
   "q": "CDF で、ある行の price を 100 から 120 に UPDATE しました。変更データに現れる行として正しいものはどれですか？",
   "choices": [
    "_change_type = 'insert' の1行",
    "_change_type = 'update_preimage'（price=100）と 'update_postimage'（price=120）の2行",
    "_change_type = 'update' の1行だけ",
    "何も記録されない"
   ],
   "answer": 1,
   "exp": [
    "insert は追加された行。",
    "正解。更新は、変更前（preimage）と変更後（postimage）の2行で記録される。",
    "CDF には 'update' という種類はない。",
    "CDF が有効なら記録される。"
   ],
   "point": "更新＝preimage（前）＋postimage（後）"
  },
  {
   "id": "23-3",
   "sec": "S5",
   "q": "CDF の変更データを使って下流のテーブルを最新の状態に MERGE するとき、通常除外する _change_type はどれですか？",
   "choices": [
    "delete",
    "update_postimage",
    "insert",
    "update_preimage"
   ],
   "answer": 3,
   "exp": [
    "削除された行なので、下流でも削除する。",
    "更新後の値なので、下流に反映する。",
    "追加された行なので、下流にも追加する。",
    "正解。更新前の値は、下流を最新にするためには使わないので、ふつう除外する。"
   ],
   "point": "下流への反映では update_preimage を捨てる"
  },
  {
   "id": "23-4",
   "sec": "S5",
   "q": "UPDATE が発生する Delta テーブルを、ふつうの spark.readStream.table() で読むストリーミングジョブがエラーで停止しました。更新内容も下流に伝えたい場合、最も適切な対応はどれですか？",
   "choices": [
    "skipChangeCommits を true にして更新を無視する",
    "チェックポイントを削除して最初から読み直す",
    "ストリーミングをやめて毎回全件を読む",
    "Change Data Feed を有効にして、readChangeFeed = true で読む"
   ],
   "answer": 3,
   "exp": [
    "止まらなくはなるが、更新の内容は下流に伝わらない。",
    "また同じ更新で止まり、データの重複も起きる。",
    "動くが、効率が悪い。",
    "正解。CDF なら更新・削除も変更として読める。"
   ],
   "point": "UPDATE・DELETE も伝える → readChangeFeed"
  },
  {
   "id": "23-5",
   "sec": "S5",
   "q": "今日、あるテーブルで Change Data Feed を有効にしました。先月の変更を CDF で読むことはできますか？",
   "choices": [
    "VACUUM すれば読める",
    "できる。CDF は過去の変更もさかのぼって記録している",
    "OPTIMIZE すれば読める",
    "できない。CDF は有効にしたあとの変更だけを記録する"
   ],
   "answer": 3,
   "exp": [
    "VACUUM は古いファイルを消すもので、むしろ読めるものが減る。",
    "過去にはさかのぼれない。",
    "関係ない。",
    "正解。有効にする前の変更は記録されていない。"
   ],
   "point": "CDF は有効にしたあとだけ"
  },
  {
   "id": "23-6",
   "sec": "S5",
   "q": "SQL で、テーブル silver.customers のバージョン 10 以降の変更を読む書き方として正しいものはどれですか？",
   "choices": [
    "SELECT * FROM event_log('silver.customers')",
    "SELECT * FROM silver.customers VERSION AS OF 10",
    "SELECT * FROM table_changes('silver.customers', 10)",
    "DESCRIBE HISTORY silver.customers"
   ],
   "answer": 2,
   "exp": [
    "パイプラインのイベントログを読む関数。",
    "これはバージョン 10 時点のテーブルの状態（タイムトラベル）で、変更データではない。",
    "正解。table_changes で、指定したバージョンからの変更データを読める。",
    "操作の履歴の一覧で、行ごとの変更は読めない。"
   ],
   "point": "SQL で変更を読む → table_changes()"
  },
  {
   "id": "23-7",
   "sec": "S5",
   "q": "CDF の変更データに付く列のうち、変更が何番目のバージョンで起きたかを表すものはどれですか？",
   "choices": [
    "_rescued_data",
    "_commit_timestamp",
    "_change_type",
    "_commit_version"
   ],
   "answer": 3,
   "exp": [
    "Auto Loader のスキーマに合わないデータを入れる列で、CDF とは関係ない。",
    "変更が起きた時刻。",
    "変更の種類（insert など）。",
    "正解。コミットのバージョン番号。"
   ],
   "point": "_commit_version＝何番目のバージョンか"
  },
  {
   "id": "23-8",
   "sec": "S5",
   "q": "Change Data Feed の使いどころとして、適切でないものはどれですか？",
   "choices": [
    "変更だけを外部のシステムに連携する",
    "ゴールドテーブルを変更分だけで増分更新する",
    "テーブルの小さいファイルをまとめて読み込みを速くする",
    "いつ・どの行がどう変わったかを監査する"
   ],
   "answer": 2,
   "exp": [
    "適切。変更だけを送れる。",
    "適切。CDF の代表的な使い方。",
    "正解（適切でない）。小さいファイルをまとめるのは OPTIMIZE の役割。",
    "適切。変更の履歴を調べられる。"
   ],
   "point": "ファイルをまとめる＝OPTIMIZE（CDF ではない）"
  }
 ]
};
