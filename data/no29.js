window.DBP_QUIZ=window.DBP_QUIZ||{};window.DBP_QUIZ["29"]={
 "no": "29",
 "title": "Declarative Automation Bundles（旧 DABs）でデプロイ",
 "short": "Declarative Automation Bundles",
 "sec": "S1",
 "questions": [
  {
   "id": "29-1",
   "sec": "S1",
   "q": "同じジョブの定義を、開発・ステージング・本番の各ワークスペースに、設定のずれなく配置したい。定義は Git で管理し、CI/CD から自動でデプロイしたい。最も適切な方法はどれですか？",
   "choices": [
    "各ワークスペースで画面から同じジョブを手作業で作る",
    "ジョブの画面をスクリーンショットで共有する",
    "本番のジョブを開発ワークスペースにコピー＆ペーストする",
    "Declarative Automation Bundles（旧 DABs）で、ジョブを databricks.yml に定義し、targets ごとに databricks bundle deploy -t <ターゲット> する"
   ],
   "answer": 3,
   "exp": [
    "手作業ではずれが生じ、記録も残らない。",
    "再現できない。",
    "手作業のコピーで、ずれや漏れが起きる。",
    "正解。同じ YAML からターゲットごとにデプロイすれば、設定がそろい、Git で管理でき、CI/CD にも組み込める。"
   ],
   "point": "ジョブをコード管理してデプロイ → バンドル"
  },
  {
   "id": "29-2",
   "sec": "S1",
   "q": "databricks.yml の中で、開発環境と本番環境で異なる値（例：カタログ名）を扱う最も適切な方法はどれですか？",
   "choices": [
    "本番だけ画面で設定を変える",
    "環境ごとに別々のリポジトリを作る",
    "カタログ名をノートブックに直接書き、デプロイのたびに手で書き換える",
    "variables で変数を定義し、targets ごとに値を上書きする（${var.catalog} で参照）"
   ],
   "answer": 3,
   "exp": [
    "次のデプロイで上書きされ、ずれも起きる。",
    "管理が二重になり、ずれのもと。",
    "手作業のミスが起きる。",
    "正解。変数を使えば、同じ定義のまま環境ごとに値だけ変えられる。"
   ],
   "point": "環境で変わる値 → variables＋targets"
  },
  {
   "id": "29-3",
   "sec": "S1",
   "q": "バンドルを mode: development のターゲットにデプロイしたときの動きとして、正しいものはどれですか？",
   "choices": [
    "ジョブは作られない",
    "サービスプリンシパルでしかデプロイできない",
    "リソース名の前に [dev ユーザー名] が付き、ジョブのスケジュールは一時停止される",
    "本番と同じ名前で作られ、スケジュールも有効になる"
   ],
   "answer": 2,
   "exp": [
    "ジョブは作られる。",
    "development モードは開発者自身でデプロイする。",
    "正解。開発者ごとに名前が分かれ、開発中のジョブが勝手に動かないようになっている。",
    "それは production モードの動き。"
   ],
   "point": "development＝[dev 名前]＋スケジュール停止"
  },
  {
   "id": "29-4",
   "sec": "S1",
   "q": "本番ターゲットのジョブを、個人ではなくサービスプリンシパルの権限で実行させたい。databricks.yml で指定する項目はどれですか？",
   "choices": [
    "targets の中の run_as（service_principal_name）",
    "variables の default",
    "resources の task_key",
    "bundle の name"
   ],
   "answer": 0,
   "exp": [
    "正解。run_as で、ジョブを実行するアカウントを指定できる。",
    "変数の既定値。",
    "タスクの名前。",
    "バンドルの名前。"
   ],
   "point": "実行アカウント → run_as"
  },
  {
   "id": "29-5",
   "sec": "S1",
   "q": "バンドルを本番にデプロイする前に、YAML の書き方や設定に誤りがないかを確認するコマンドはどれですか？",
   "choices": [
    "databricks jobs delete",
    "databricks bundle validate",
    "databricks bundle destroy",
    "databricks bundle run"
   ],
   "answer": 1,
   "exp": [
    "ジョブを削除するコマンド。",
    "正解。validate で設定を検証できる。CI の PR チェックでもよく使う。",
    "バンドルで作ったリソースを削除するコマンド。",
    "デプロイ済みのジョブなどを実行するコマンド。"
   ],
   "point": "確認 → bundle validate"
  },
  {
   "id": "29-6",
   "sec": "S1",
   "q": "画面で作って運用している既存のジョブを、これからバンドルでコード管理したい。最も適切な方法はどれですか？",
   "choices": [
    "バンドルでは既存のジョブは管理できない",
    "databricks bundle generate job --existing-job-id <ID> で YAML を作り、既存のジョブとひも付けて管理する",
    "ジョブの JSON をメールで送る",
    "ジョブを削除してから、YAML を一から手で書く"
   ],
   "answer": 1,
   "exp": [
    "generate と bind で管理に移せる。",
    "正解。generate で既存のジョブの定義とノートブックを取り込める。",
    "管理にならない。",
    "手間がかかり、設定を写し間違える危険がある。"
   ],
   "point": "既存のジョブを取り込む → bundle generate"
  },
  {
   "id": "29-7",
   "sec": "S1",
   "q": "バンドルでデプロイしている本番のジョブで、急いで画面からタスクのタイムアウトを変更しました。次に CI/CD でバンドルがデプロイされると、どうなりますか？",
   "choices": [
    "何も起きない",
    "画面での変更が YAML に自動で書き戻される",
    "デプロイが永久に止まる",
    "バンドルの定義で上書きされ、画面での変更は失われる"
   ],
   "answer": 3,
   "exp": [
    "上書きされる。",
    "自動で書き戻されることはない。",
    "そうはならない。",
    "正解。バンドルは YAML の定義どおりに作り直すので、画面での直接の変更は上書きされる。変更は YAML で行う。"
   ],
   "point": "本番を画面で変えない（YAML で変える）"
  },
  {
   "id": "29-8",
   "sec": "S1",
   "q": "databricks.yml の resources と targets の役割の説明として正しいものはどれですか？",
   "choices": [
    "resources は作るもの（ジョブ・パイプラインなど）の定義、targets はデプロイ先の環境ごとの設定",
    "どちらもノートブックのコードを書く場所",
    "resources は環境ごとの設定、targets は作るものの定義",
    "どちらも変数を定義する場所"
   ],
   "answer": 0,
   "exp": [
    "正解。何を作るか（resources）と、どこにどう作るか（targets）を分けて書く。",
    "コードはノートブックや .py ファイルに書き、YAML からパスで参照する。",
    "説明が逆。",
    "変数は variables で定義する。"
   ],
   "point": "resources＝何を／targets＝どこに"
  }
 ]
};
