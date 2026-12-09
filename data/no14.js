window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["14"]={
 "no": "14",
 "title": "イベントログと外からの操作：REST API・CLI・SDK・シークレット",
 "short": "イベントログと API・CLI・SDK",
 "sec": "S4",
 "questions": [
  {
   "id": "14-1",
   "sec": "S4",
   "q": "Lakeflow Pipelines のテーブルに設定したエクスペクテーションについて、日ごとの不合格件数の推移を SQL で集計したい。最も適切な情報源はどれですか？",
   "choices": [
    "パイプラインのイベントログ（event_type = 'flow_progress' の details にある data_quality）",
    "クラスタのドライバーログ",
    "テーブルの DESCRIBE HISTORY",
    "system.billing.usage"
   ],
   "answer": 0,
   "exp": [
    "正解。エクスペクテーションの結果は、イベントログの flow_progress に記録される。event_log() で読める。",
    "ログの文字を探すのは大変で、集計にも向かない。",
    "テーブルの変更履歴で、エクスペクテーションの合否件数はわからない。",
    "コストの記録で、品質の結果は入っていない。"
   ],
   "point": "品質の結果 → イベントログ flow_progress"
  },
  {
   "id": "14-2",
   "sec": "S4",
   "q": "マテリアライズドビューの更新が毎回遅く、増分ではなく全件の再計算になっているのではと疑っています。理由も含めて確かめるには、イベントログのどの event_type を見ますか？",
   "choices": [
    "update_progress",
    "planning_information",
    "user_action",
    "cluster_resources"
   ],
   "answer": 1,
   "exp": [
    "更新全体の状態（開始・失敗・完了）で、増分かどうかの理由はわからない。",
    "正解。planning_information に、増分で更新できたか、全件再計算になったか、その理由が記録される。",
    "だれが開始・停止したかの記録。",
    "コンピュートの状況の記録。"
   ],
   "point": "増分か全件か → planning_information"
  },
  {
   "id": "14-3",
   "sec": "S4",
   "q": "パイプラインのイベントログを SQL で読む方法として正しいものはどれですか？",
   "choices": [
    "DESCRIBE EVENTS main.sales.orders_silver",
    "SELECT * FROM system.billing.usage",
    "SELECT * FROM event_log(TABLE(main.sales.orders_silver))",
    "SHOW LOGS"
   ],
   "answer": 2,
   "exp": [
    "このようなコマンドはない。",
    "コストのテーブル。",
    "正解。event_log() 関数にパイプラインのテーブル（またはパイプライン ID）を渡して読む。",
    "このようなコマンドはない。"
   ],
   "point": "event_log(TABLE(…)) で読む"
  },
  {
   "id": "14-4",
   "sec": "S4",
   "q": "Auto Loader のストリーミング処理で、データが届く量に処理が追いついていないかを監視したい。最も注目すべき指標はどれですか？",
   "choices": [
    "クラスタの作成日",
    "未処理のファイル数・バイト数（バックログ。numFilesOutstanding など）が増え続けていないか",
    "ノートブックのセルの数",
    "テーブルのコメントの長さ"
   ],
   "answer": 1,
   "exp": [
    "関係ない。",
    "正解。バックログが増え続けるなら、入る速さに処理が追いついていない。",
    "関係ない。",
    "関係ない。"
   ],
   "point": "ストリーミングの遅れ → バックログ"
  },
  {
   "id": "14-5",
   "sec": "S4",
   "q": "CI/CD のスクリプトから、Databricks のジョブを実行して結果を待ちたい。Python で書きたい場合、最も適した方法はどれですか？",
   "choices": [
    "ノートブックをメールで送る",
    "Databricks SDK の WorkspaceClient().jobs.run_now(job_id=…).result() を使う",
    "ブラウザを自動操作してボタンを押す",
    "ジョブの画面のスクリーンショットを撮る"
   ],
   "answer": 1,
   "exp": [
    "実行はできない。",
    "正解。SDK は Python から REST API を使いやすくした部品。run_now で実行し、result() で終わるまで待てる。",
    "壊れやすく、正しい方法ではない。",
    "実行はできない。"
   ],
   "point": "Python で自動化 → SDK"
  },
  {
   "id": "14-6",
   "sec": "S4",
   "q": "REST API・CLI・SDK の関係として正しいものはどれですか？",
   "choices": [
    "3つはまったく別の機能で、できることが違う",
    "SDK は Databricks の画面からしか使えない",
    "CLI と SDK は、REST API を使いやすく包んだもので、中身は同じ API を呼んでいる",
    "CLI は Python からしか使えない"
   ],
   "answer": 2,
   "exp": [
    "中身は同じ REST API。",
    "SDK はプログラムから使う。",
    "正解。CLI はコマンド、SDK はプログラムの部品として、同じ REST API を使いやすくしている。",
    "CLI はコマンドとして、シェルなどから使う。"
   ],
   "point": "CLI・SDK＝REST API を包んだもの"
  },
  {
   "id": "14-7",
   "sec": "S4",
   "q": "毎晩の本番の自動化処理から Databricks の API を呼び出します。認証の方法として最も適切なものはどれですか？",
   "choices": [
    "認証なしで呼ぶ",
    "担当者個人のトークンをスクリプトに直接書く",
    "サービスプリンシパルを作り、OAuth で認証する（資格情報はシークレットなどで管理）",
    "管理者のパスワードを共有する"
   ],
   "answer": 2,
   "exp": [
    "API は認証が必要。",
    "個人に依存し、退職・異動で止まる。コードに書くと漏えいの危険もある。",
    "正解。サービスプリンシパルはロボット用のアカウント。資格情報はコードに書かずにシークレットなどで管理する。",
    "パスワードの共有はセキュリティ上の大問題。"
   ],
   "point": "自動化 → サービスプリンシパル＋OAuth"
  },
  {
   "id": "14-8",
   "sec": "S4",
   "q": "ジョブのどのタスクが繰り返し失敗しているか、過去の実行を見比べて素早く把握したい。ジョブの画面で最も適した表示はどれですか？",
   "choices": [
    "クラスタのイベントログ",
    "ノートブックのセル出力",
    "Catalog Explorer",
    "マトリックス表示（タスク×実行の表）"
   ],
   "answer": 3,
   "exp": [
    "クラスタの起動・停止などの記録で、タスクの失敗の比較には向かない。",
    "1回の実行の結果しかわからない。",
    "データの一覧を見る画面。",
    "正解。マトリックス表示では、タスクごとに過去の実行の成功・失敗が並び、繰り返し失敗するタスクが一目でわかる。"
   ],
   "point": "どのタスクがよく失敗するか → マトリックス表示"
  },
  {
   "id": "14-9",
   "sec": "S4",
   "q": "昨日、だれかが Lakeflow Pipelines のパイプラインで完全更新（full refresh）を実行し、データが作り直されていました。だれが実行したかを調べるのに最も適切なものはどれですか？",
   "choices": [
    "テーブルの _rescued_data 列を見る",
    "クラスタのドライバーログを見る",
    "パイプラインのイベントログで event_type = 'user_action' のイベントを見る",
    "system.billing.usage を見る"
   ],
   "answer": 2,
   "exp": [
    "Auto Loader の列で関係ない。",
    "操作した人の記録ではない。",
    "正解。user_action に、だれが開始・停止・完全更新などをしたかが記録される。",
    "費用の記録で、だれが操作したかはわからない。"
   ],
   "point": "パイプラインの操作の記録 → user_action"
  },
  {
   "id": "14-10",
   "sec": "S4",
   "q": "CI のパイプラインで、テスト用のノートブックを、ジョブとして保存せずに一度だけ Databricks で実行したい。最も適切な API はどれですか？",
   "choices": [
    "Jobs API の jobs create",
    "Jobs API の runs submit",
    "Jobs API の jobs reset",
    "SQL Statement Execution API"
   ],
   "answer": 1,
   "exp": [
    "ジョブを作って保存する。",
    "正解。runs submit はジョブを保存せずに1回だけ実行する。ジョブの一覧には残らない。",
    "既存のジョブの設定を置きかえる。",
    "SQL を実行する API で、ノートブックの実行ではない。"
   ],
   "point": "保存せず1回だけ → runs submit"
  },
  {
   "id": "14-11",
   "sec": "S4",
   "q": "Kafka に接続するパスワードを、ノートブックに直接書かずに使いたい。最も適切な方法はどれですか？",
   "choices": [
    "ノートブックの先頭にパスワードを書いて、そのセルを非表示にする",
    "シークレットスコープに登録し、dbutils.secrets.get(scope, key) で取り出す",
    "パスワードを Delta テーブルに保存して全員に SELECT を付ける",
    "ジョブのパラメータにパスワードを書く"
   ],
   "answer": 1,
   "exp": [
    "コードに残り、Git などから見えてしまう。",
    "正解。シークレットは表示しても [REDACTED] になり、読める人も ACL で決められる。",
    "だれでも見られてしまう。",
    "設定画面で見えてしまう。"
   ],
   "point": "パスワード → シークレット（dbutils.secrets.get）"
  },
  {
   "id": "14-12",
   "sec": "S4",
   "q": "会社ではすでに Apache Airflow でバッチ全体を管理しています。Airflow から Databricks のジョブを起動し、完了を確認したい。最も適切な方法はどれですか？",
   "choices": [
    "ジョブの画面を人が見て、終わったら Airflow を手で進める",
    "Airflow の中で Spark をインストールして同じ処理を書き直す",
    "Airflow から Jobs API の run-now（Databricks 用のオペレーター）でジョブを起動する",
    "Databricks のジョブを毎分のスケジュールにして Airflow と同期させる"
   ],
   "answer": 2,
   "exp": [
    "自動化にならない。",
    "Databricks の良さを捨てることになり、手間も大きい。",
    "正解。外部のオーケストレーターからは、Jobs API（run-now）で起動・状態の確認ができる。",
    "空回りが多く、正確に連携できない。"
   ],
   "point": "外部のオーケストレーター → Jobs API run-now"
  }
 ]
};
