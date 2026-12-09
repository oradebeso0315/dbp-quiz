window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["05"]={
 "no": "05",
 "title": "AUTO CDC（旧 APPLY CHANGES）と SCD タイプ1・2",
 "short": "AUTO CDC と SCD",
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
  }
 ]
};
