window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["18"]={
 "no": "18",
 "title": "システムテーブル：請求・コンピュート・アクセス・Lakeflow",
 "short": "システムテーブル",
 "sec": "S4",
 "questions": [
  {
   "id": "18-1",
   "sec": "S4",
   "q": "過去30日間で、どのジョブに最もコストがかかったかを SQL で調べたい。最も適切な方法はどれですか？",
   "choices": [
    "system.access.audit の件数をジョブごとに数える",
    "system.compute.clusters の台数を数える",
    "各ジョブのノートブックに処理時間を書き出させる",
    "system.billing.usage を usage_metadata.job_id で集計し、system.billing.list_prices の単価と掛け合わせる"
   ],
   "answer": 3,
   "exp": [
    "監査ログはだれが何をしたかの記録で、コストは入っていない。",
    "台数だけではコストはわからない。",
    "自分で記録しなくても、システムテーブルにある。",
    "正解。usage に使用量（DBU）とジョブ ID、list_prices に単価がある。掛け合わせるとコストになる。"
   ],
   "point": "コスト → billing.usage × list_prices"
  },
  {
   "id": "18-2",
   "sec": "S4",
   "q": "部署ごとのクラウドコストを毎月報告したい。最も適切な準備と集計方法はどれですか？",
   "choices": [
    "部署ごとに別のアカウントを作る",
    "ジョブやクラスタ、サーバーレスの予算ポリシーに team タグを付け、system.billing.usage の custom_tags で集計する",
    "クラウドの請求書を手で分ける",
    "system.query.history を部署ごとに数える"
   ],
   "answer": 1,
   "exp": [
    "管理が大変になり、必要以上に大がかり。",
    "正解。タグは usage の custom_tags に記録されるので、部署別に集計できる。",
    "手作業ではミスが起き、続かない。",
    "クエリの履歴ではコストは集計できない。"
   ],
   "point": "部署別コスト → タグ＋custom_tags"
  },
  {
   "id": "18-3",
   "sec": "S4",
   "q": "昨日、本番カタログのテーブルの権限が変更されました。だれが変更したかを調べるには、どのシステムテーブルを使いますか？",
   "choices": [
    "system.compute.node_timeline",
    "system.access.audit",
    "system.lakeflow.jobs",
    "system.billing.usage"
   ],
   "answer": 1,
   "exp": [
    "クラスタのノードの使用率の記録。",
    "正解。監査ログに、だれが・いつ・どんな操作（updatePermissions など）をしたかが記録されている。",
    "ジョブの一覧。",
    "使用量とコストの記録。"
   ],
   "point": "だれが何をした → access.audit"
  },
  {
   "id": "18-4",
   "sec": "S4",
   "q": "silver.orders の列 amount の型を変更したい。変更前に、この列を使っている下流のテーブルを洗い出したい。最も適した情報源はどれですか？",
   "choices": [
    "system.access.column_lineage（またはカタログエクスプローラーのリネージ）",
    "system.billing.list_prices",
    "DESCRIBE DETAIL silver.orders",
    "system.compute.clusters"
   ],
   "answer": 0,
   "exp": [
    "正解。列のリネージで、どの列からどの列が作られたかがわかり、影響範囲を調べられる。",
    "単価の表で関係ない。",
    "テーブル自体の詳細（場所・サイズなど）しかわからない。",
    "クラスタの設定で関係ない。"
   ],
   "point": "影響範囲 → lineage"
  },
  {
   "id": "18-5",
   "sec": "S4",
   "q": "この1週間で失敗が多いジョブと、実行時間がだんだん長くなっているジョブを見つけたい。最も適したシステムテーブルはどれですか？",
   "choices": [
    "system.billing.list_prices",
    "system.access.table_lineage",
    "system.lakeflow.job_run_timeline",
    "system.access.audit"
   ],
   "answer": 2,
   "exp": [
    "単価の表。",
    "テーブルのつながりの記録。",
    "正解。実行ごとの開始・終了時刻と結果が記録されている。",
    "操作の記録で、ジョブの結果や時間を見るのには向かない。"
   ],
   "point": "ジョブの結果・時間 → lakeflow.job_run_timeline"
  },
  {
   "id": "18-6",
   "sec": "S4",
   "q": "SQL ウェアハウスで遅いクエリや、よく実行されるクエリを調べたい。最も適したシステムテーブルはどれですか？",
   "choices": [
    "system.query.history",
    "system.lakeflow.job_tasks",
    "system.billing.usage",
    "system.compute.clusters"
   ],
   "answer": 0,
   "exp": [
    "正解。SQL の実行履歴（時間・ユーザー・文など）が記録されている。",
    "ジョブのタスク一覧。",
    "使用量。クエリ単位の時間はわからない。",
    "クラスタの設定。"
   ],
   "point": "遅い SQL → query.history"
  },
  {
   "id": "18-7",
   "sec": "S4",
   "q": "クラスタのサイズが大きすぎないか判断するため、ノードの CPU・メモリ使用率の推移を確認したい。どのシステムテーブルを使いますか？",
   "choices": [
    "system.query.history",
    "system.access.audit",
    "system.billing.list_prices",
    "system.compute.node_timeline"
   ],
   "answer": 3,
   "exp": [
    "SQL の履歴。",
    "操作の記録。",
    "単価の表。",
    "正解。node_timeline にノードごとの使用率の推移が記録されている。"
   ],
   "point": "使用率 → compute.node_timeline"
  },
  {
   "id": "18-8",
   "sec": "S4",
   "q": "システムテーブルについて、正しい説明はどれですか？",
   "choices": [
    "ジョブの中からは読めない",
    "自分で INSERT してログを記録する必要がある",
    "Databricks が自動で記録する読み取り専用のテーブルで、system カタログにあり、見るには権限（USE・SELECT）が必要",
    "だれでも書き換えられる"
   ],
   "answer": 2,
   "exp": [
    "権限があれば、ジョブやダッシュボード、アラートからも読める。",
    "Databricks が自動で記録する。",
    "正解。読み取り専用で、管理者が有効化し、権限を付けた人が SELECT で読める。",
    "読み取り専用で、書き換えはできない。"
   ],
   "point": "システムテーブル＝自動記録・読み取り専用"
  }
 ]
};
