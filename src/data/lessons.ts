import { Lesson } from "@/types";

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "SELECT基礎",
    subtitle: "データの取得",
    description:
      "SELECTはデータベースからデータを取得する最も基本的な命令です。テーブルから必要なカラム（列）を指定して取り出します。",
    sqlConcept:
      "SELECT カラム名 FROM テーブル名;\n\n全てのカラムを取得する場合は * を使います:\nSELECT * FROM テーブル名;",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary FROM employees",
    expectedColumns: ["name", "salary"],
    hint: "SELECT カラム1, カラム2 FROM テーブル名 の形式です",
    domoComparison: {
      tileName: "入力データセット",
      tileIcon: "📥",
      description:
        "DOMOでは、Magic ETLのキャンバスに「入力データセット」タイルをドラッグ＆ドロップするだけでデータを取得できます。カラムの選択は「列の選択」タイルで行います。",
      steps: [
        "「入力データセット」タイルをキャンバスに配置",
        "データセットを選択",
        "「列の選択」タイルを接続してカラムを選択",
      ],
      advantage:
        "SQLの構文を覚える必要なし！ドラッグ＆ドロップでデータ取得完了",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "列の選択\n(name, salary)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "データセットから特定のカラムだけを取得するには、どのタイルを使いますか？",
      tileSelectOptions: ["フィルター", "列の選択", "グループ化", "並べ替え"],
      tileSelectAnswer: 1,
      orderQuestion: "名前と給与だけを取得するETLフローの正しい順番は？",
      orderItems: ["出力データセット", "列の選択 (name, salary)", "入力データセット (employees)"],
      orderAnswer: [2, 1, 0],
      settingQuestion: "「列の選択」タイルで不要なカラムを除外するモードは？",
      settingOptions: ["含める（Include）モード", "除外する（Remove）モード", "名前変更（Rename）モード"],
      settingAnswer: 1,
    },
  },
  {
    id: 2,
    title: "WHERE",
    subtitle: "条件でフィルタ",
    description:
      "WHERE句を使うと、条件に合致するデータだけを取得できます。=, >, <, >=, <=, != などの比較演算子が使えます。",
    sqlConcept:
      "SELECT * FROM テーブル名 WHERE 条件;\n\n例:\nSELECT * FROM employees WHERE salary >= 450000;",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary FROM employees WHERE salary >= 450000",
    expectedColumns: ["name", "salary"],
    hint: "WHERE salary >= 450000 で給与45万以上を絞り込みます",
    domoComparison: {
      tileName: "フィルタータイル",
      tileIcon: "🔍",
      description:
        "DOMOでは「フィルター」タイルを使って条件を設定します。GUI上で列・演算子・値を選ぶだけでフィルタリングが完了します。",
      steps: [
        "入力データセットの後に「フィルター」タイルを接続",
        "フィルター条件: salary >= 450000 を設定",
        "複数条件もAND/ORで簡単に追加可能",
      ],
      advantage:
        "条件の設定がドロップダウンで完結。構文エラーの心配なし！",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "フィルター\n(salary >= 450000)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "条件に合致するデータだけを残すには、どのタイルを使いますか？",
      tileSelectOptions: ["グループ化", "結合", "フィルター", "列の選択"],
      tileSelectAnswer: 2,
      orderQuestion: "給与45万円以上の社員を抽出するETLフローの正しい順番は？",
      orderItems: ["フィルター (salary >= 450000)", "出力データセット", "入力データセット (employees)"],
      orderAnswer: [2, 0, 1],
      settingQuestion: "フィルタータイルで「salary >= 450000 かつ department_id = 1」を設定する場合、条件の結合は？",
      settingOptions: ["OR（いずれか）", "AND（すべて）", "NOT（否定）"],
      settingAnswer: 1,
    },
  },
  {
    id: 3,
    title: "ORDER BY",
    subtitle: "並べ替え",
    description:
      "ORDER BYを使うと、結果を指定したカラムで並べ替えられます。ASCで昇順（デフォルト）、DESCで降順です。",
    sqlConcept:
      "SELECT * FROM テーブル名 ORDER BY カラム名 ASC|DESC;\n\n例:\nSELECT * FROM employees ORDER BY salary DESC;",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary FROM employees ORDER BY salary DESC",
    expectedColumns: ["name", "salary"],
    hint: "ORDER BY salary DESC で給与の高い順に並べます",
    domoComparison: {
      tileName: "並べ替えタイル",
      tileIcon: "↕️",
      description:
        "DOMOでは「並べ替え」タイルで、対象カラムと昇順/降順を選ぶだけです。複数カラムでのソートもGUIで直感的に設定できます。",
      steps: [
        "「並べ替え」タイルを配置・接続",
        "並べ替えカラムに salary を選択",
        "降順（DESC）を選択",
      ],
      advantage:
        "昇順・降順の切り替えがワンクリック。複数キーの優先順もドラッグで変更可能",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "並べ替え\n(salary DESC)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "データを特定のカラムで並べ替えるには、どのタイルを使いますか？",
      tileSelectOptions: ["並べ替え", "フィルター", "ランク＆ウィンドウ", "グループ化"],
      tileSelectAnswer: 0,
      orderQuestion: "給与の高い順に並べるETLフローの正しい順番は？",
      orderItems: ["入力データセット", "出力データセット", "並べ替え (salary DESC)"],
      orderAnswer: [0, 2, 1],
      settingQuestion: "並べ替えタイルで、給与の「高い順」に並べるには？",
      settingOptions: ["昇順（Ascending）", "降順（Descending）", "ランダム（Random）"],
      settingAnswer: 1,
    },
  },
  {
    id: 4,
    title: "集計関数",
    subtitle: "COUNT, SUM, AVG",
    description:
      "集計関数を使うと、データの件数(COUNT)、合計(SUM)、平均(AVG)、最大(MAX)、最小(MIN)を計算できます。",
    sqlConcept:
      "SELECT COUNT(*) FROM テーブル名;\nSELECT AVG(カラム名) FROM テーブル名;\nSELECT SUM(カラム名) FROM テーブル名;",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT COUNT(*) as employee_count, AVG(salary) as avg_salary FROM employees",
    expectedColumns: ["employee_count", "avg_salary"],
    hint: "COUNT(*)で件数、AVG(salary)で平均給与。ASでエイリアスを付けましょう",
    domoComparison: {
      tileName: "グループ化タイル",
      tileIcon: "📊",
      description:
        "DOMOでは「グループ化」タイルで集計関数を適用できます。グループ化キーなしで全体の集計、キー指定でグループ別集計が可能です。",
      steps: [
        "「グループ化」タイルを配置・接続",
        "集計の種類（COUNT, AVG等）をドロップダウンから選択",
        "対象カラムを指定",
      ],
      advantage:
        "関数名を覚える必要なし。ドロップダウンから集計方法を選ぶだけ",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "グループ化\n(COUNT, AVG)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "データ全体のCOUNTやAVGを計算するには、どのタイルを使いますか？",
      tileSelectOptions: ["数式", "フィルター", "グループ化", "ランク＆ウィンドウ"],
      tileSelectAnswer: 2,
      orderQuestion: "社員数と平均給与を計算するETLフローの正しい順番は？",
      orderItems: ["出力データセット", "入力データセット", "グループ化 (COUNT, AVG)"],
      orderAnswer: [1, 2, 0],
      settingQuestion: "グループ化タイルでグループキーを指定しない場合、集計範囲は？",
      settingOptions: ["最初の10行のみ", "テーブル全体", "ランダムなサンプル"],
      settingAnswer: 1,
    },
  },
  {
    id: 5,
    title: "GROUP BY",
    subtitle: "グループ集計",
    description:
      "GROUP BYを使うと、指定したカラムの値でグループ分けし、各グループに集計関数を適用できます。",
    sqlConcept:
      "SELECT カラム名, 集計関数(カラム名)\nFROM テーブル名\nGROUP BY カラム名;\n\n例: 部署ごとの平均給与",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT department_id, COUNT(*) as count, AVG(salary) as avg_salary FROM employees GROUP BY department_id",
    expectedColumns: ["department_id", "count", "avg_salary"],
    hint: "GROUP BY department_id で部署ごとにグループ化します",
    domoComparison: {
      tileName: "グループ化タイル",
      tileIcon: "📊",
      description:
        "DOMOでは同じ「グループ化」タイルで、グループ化キーを追加するだけです。SQLのGROUP BYとSELECTの集計関数を1つのタイルで設定できます。",
      steps: [
        "「グループ化」タイルを配置",
        "グループキーに department_id を追加",
        "集計: COUNT(*) と AVG(salary) を追加",
      ],
      advantage:
        "GROUP BYと集計関数を別々に書く必要なし。1つのタイルで完結！",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        {
          label: "グループ化\n(department_id別\nCOUNT, AVG)",
          type: "transform",
          color: "#2196F3",
        },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "部署ごとに集計するには、グループ化タイルで何を設定しますか？",
      tileSelectOptions: ["フィルター条件", "グループキー", "並べ替え順", "結合キー"],
      tileSelectAnswer: 1,
      orderQuestion: "部署別の社員数と平均給与を出すETLフローの正しい順番は？",
      orderItems: ["グループ化 (department_id別)", "出力データセット", "入力データセット"],
      orderAnswer: [2, 0, 1],
      settingQuestion: "グループ化タイルでdepartment_idをグループキーに設定した場合の動作は？",
      settingOptions: ["department_idの値ごとに集計される", "department_idが削除される", "department_idで並べ替えられる"],
      settingAnswer: 0,
    },
  },
  {
    id: 6,
    title: "JOIN",
    subtitle: "テーブル結合",
    description:
      "JOINを使うと、2つ以上のテーブルを関連するカラムで結合できます。最も一般的なのはINNER JOINです。",
    sqlConcept:
      "SELECT a.カラム, b.カラム\nFROM テーブルA a\nJOIN テーブルB b ON a.キー = b.キー;\n\n例: 社員と部署名を結合",
    sampleTables: ["employees", "departments"],
    expectedQuery:
      "SELECT e.name, d.name as department_name, e.salary FROM employees e JOIN departments d ON e.department_id = d.id",
    expectedColumns: ["name", "department_name", "salary"],
    hint: "employees e JOIN departments d ON e.department_id = d.id で結合します",
    domoComparison: {
      tileName: "結合タイル",
      tileIcon: "🔗",
      description:
        "DOMOでは「結合」タイルで2つの入力を接続し、結合キーを設定するだけです。INNER/LEFT/RIGHT/OUTERもドロップダウンで選択できます。",
      steps: [
        "2つの入力データセットを配置",
        "「結合」タイルに両方を接続",
        "結合キー: department_id = id を設定",
        "結合タイプ: Inner Join を選択",
      ],
      advantage:
        "複雑なJOIN構文不要。ビジュアルで結合関係が一目瞭然！",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "入力データセット\n(departments)", type: "input", color: "#4CAF50" },
        { label: "結合\n(INNER JOIN)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "2つのテーブルを共通キーで結合するには、どのタイルを使いますか？",
      tileSelectOptions: ["追加（Append）", "結合（Join）", "グループ化", "フィルター"],
      tileSelectAnswer: 1,
      orderQuestion: "社員データと部署データを結合するETLフローの正しい順番は？",
      orderItems: ["結合 (department_id = id)", "入力: departments", "出力データセット", "入力: employees"],
      orderAnswer: [3, 1, 0, 2],
      settingQuestion: "結合タイルで、両方のテーブルにマッチするデータだけを取得する結合タイプは？",
      settingOptions: ["Left Join", "Inner Join", "Full Outer Join"],
      settingAnswer: 1,
    },
  },
  {
    id: 7,
    title: "UNION",
    subtitle: "データ統合",
    description:
      "UNIONを使うと、2つ以上のSELECT結果を縦に結合できます。UNION ALLは重複を含み、UNIONは重複を除去します。",
    sqlConcept:
      "SELECT カラム FROM テーブルA\nUNION ALL\nSELECT カラム FROM テーブルB;\n\n例: 東京と大阪の部署を統合",
    sampleTables: ["departments"],
    expectedQuery:
      "SELECT name, location FROM departments WHERE location = '東京' UNION ALL SELECT name, location FROM departments WHERE location != '東京'",
    expectedColumns: ["name", "location"],
    hint: "2つのSELECT文をUNION ALLで繋げます",
    domoComparison: {
      tileName: "追加タイル（Append）",
      tileIcon: "➕",
      description:
        "DOMOでは「追加」タイルで複数の入力を縦に結合します。カラムのマッピングも自動 or 手動で設定でき、SQLのUNION相当の処理が簡単にできます。",
      steps: [
        "複数の入力データセットを配置",
        "「追加」タイルに全ての入力を接続",
        "カラムのマッピングを確認・調整",
      ],
      advantage:
        "カラム名が異なる場合も自動マッピング。複数テーブルの統合がビジュアルに完結",
      flowTiles: [
        { label: "入力1\n(東京の部署)", type: "input", color: "#4CAF50" },
        { label: "入力2\n(その他の部署)", type: "input", color: "#4CAF50" },
        { label: "追加\n(UNION ALL)", type: "transform", color: "#2196F3" },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "2つのデータセットを縦に統合（行を追加）するには、どのタイルを使いますか？",
      tileSelectOptions: ["結合（Join）", "追加（Append）", "グループ化", "数式"],
      tileSelectAnswer: 1,
      orderQuestion: "2つのデータセットを縦に統合するETLフローの正しい順番は？",
      orderItems: ["追加 (Append)", "入力2: その他の部署", "出力データセット", "入力1: 東京の部署"],
      orderAnswer: [3, 1, 0, 2],
      settingQuestion: "「結合(Join)」と「追加(Append)」の違いは？",
      settingOptions: ["結合は横に、追加は縦にデータを統合", "結合は縦に、追加は横にデータを統合", "どちらも同じ動作"],
      settingAnswer: 0,
    },
  },
  {
    id: 8,
    title: "CASE WHEN",
    subtitle: "条件分岐",
    description:
      "CASE WHEN式を使うと、条件に応じて値を変換できます。Excelの IF 関数に似ています。",
    sqlConcept:
      "SELECT\n  CASE\n    WHEN 条件1 THEN 値1\n    WHEN 条件2 THEN 値2\n    ELSE デフォルト値\n  END as エイリアス\nFROM テーブル名;",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary, CASE WHEN salary >= 500000 THEN '高' WHEN salary >= 400000 THEN '中' ELSE '低' END as salary_rank FROM employees",
    expectedColumns: ["name", "salary", "salary_rank"],
    hint: "CASE WHEN salary >= 500000 THEN '高' ... END の形式で給与ランクを作成",
    domoComparison: {
      tileName: "数式タイル / 値のマッピング",
      tileIcon: "🔀",
      description:
        "DOMOでは「値のマッピング」タイルで値の変換を、「数式」タイルでより複雑な条件分岐を設定できます。GUIで条件と出力値を指定するだけです。",
      steps: [
        "「値のマッピング」タイルを配置",
        "対象カラム: salary を選択",
        "条件: >= 500000 → '高', >= 400000 → '中', それ以外 → '低'",
        "出力カラム名: salary_rank を設定",
      ],
      advantage:
        "CASE WHEN構文を覚えなくても、条件と値をフォームに入力するだけ！",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        {
          label: "値のマッピング\n(salary → rank)",
          type: "transform",
          color: "#2196F3",
        },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "値を条件に応じてカテゴリに変換するには、どのタイルが最適ですか？",
      tileSelectOptions: ["フィルター", "値のマッピング", "グループ化", "並べ替え"],
      tileSelectAnswer: 1,
      orderQuestion: "給与をランク分けするETLフローの正しい順番は？",
      orderItems: ["入力データセット", "値のマッピング (salary → rank)", "出力データセット"],
      orderAnswer: [0, 1, 2],
      settingQuestion: "値のマッピングタイルで、どの条件にも当てはまらない場合のデフォルト値の設定は？",
      settingOptions: ["設定できない（NULLになる）", "「その他」としてデフォルト値を設定可能", "エラーになる"],
      settingAnswer: 1,
    },
  },
  {
    id: 9,
    title: "サブクエリ",
    subtitle: "入れ子クエリ",
    description:
      "サブクエリとは、SQL文の中に別のSQL文を入れ子にすることです。WHERE句やFROM句の中で使えます。",
    sqlConcept:
      "SELECT * FROM テーブル名\nWHERE カラム > (\n  SELECT AVG(カラム) FROM テーブル名\n);\n\n例: 平均給与より高い社員を取得",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)",
    expectedColumns: ["name", "salary"],
    hint: "WHERE salary > (SELECT AVG(salary) FROM employees) でサブクエリを使います",
    domoComparison: {
      tileName: "パイプライン（タイル連結）",
      tileIcon: "🔄",
      description:
        "DOMOではサブクエリという概念は不要です。各処理をタイルとして配置し、パイプラインで繋げるだけで同じ結果が得られます。",
      steps: [
        "1つ目のパス: 「グループ化」で平均給与を計算",
        "2つ目のパス: 元データと平均給与を「結合」",
        "「フィルター」で salary > avg_salary を設定",
      ],
      advantage:
        "入れ子のSQLが不要！各ステップが視覚的に分離され、デバッグも簡単",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "グループ化\n(AVG計算)", type: "transform", color: "#2196F3" },
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        { label: "結合", type: "transform", color: "#9C27B0" },
        {
          label: "フィルター\n(salary > avg)",
          type: "transform",
          color: "#2196F3",
        },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "DOMOでサブクエリ相当の処理を行うには、どの手法を使いますか？",
      tileSelectOptions: ["1つのタイルで完結", "タイルのパイプライン連結", "SQLタイルを使用", "外部ツール連携"],
      tileSelectAnswer: 1,
      orderQuestion: "平均給与より高い社員を抽出するETLフローの正しい順番は？",
      orderItems: ["フィルター (salary > avg)", "結合 (元データ + 平均値)", "出力データセット", "グループ化 (AVG計算)", "入力データセット"],
      orderAnswer: [4, 3, 1, 0, 2],
      settingQuestion: "パイプラインで中間結果を確認する方法は？",
      settingOptions: ["最終出力でしか確認できない", "各タイルのプレビュー機能で確認可能", "別のETLを作成する必要がある"],
      settingAnswer: 1,
    },
  },
  {
    id: 10,
    title: "ウィンドウ関数",
    subtitle: "RANK, ROW_NUMBER",
    description:
      "ウィンドウ関数を使うと、グループ内での順位付けや累計などが計算できます。GROUP BYと違い、元の行を保持したまま集計できます。",
    sqlConcept:
      "SELECT\n  カラム名,\n  RANK() OVER (ORDER BY カラム DESC) as rank\nFROM テーブル名;\n\nPARTITION BYでグループ内の順位も可能",
    sampleTables: ["employees"],
    expectedQuery:
      "SELECT name, salary, RANK() OVER (ORDER BY salary DESC) as salary_rank FROM employees",
    expectedColumns: ["name", "salary", "salary_rank"],
    hint: "RANK() OVER (ORDER BY salary DESC) で給与の高い順にランク付けします",
    domoComparison: {
      tileName: "ランク＆ウィンドウタイル",
      tileIcon: "🏆",
      description:
        "DOMOでは「ランク＆ウィンドウ」タイルで、ウィンドウ関数と同等の処理をGUIで設定できます。OVER句やPARTITION BYの複雑な構文が不要です。",
      steps: [
        "「ランク＆ウィンドウ」タイルを配置",
        "関数タイプ: RANK を選択",
        "順序: salary の降順を設定",
        "（任意）パーティション: department_id を追加",
      ],
      advantage:
        "OVER (PARTITION BY ... ORDER BY ...) の複雑な構文が全てGUI操作に！",
      flowTiles: [
        { label: "入力データセット\n(employees)", type: "input", color: "#4CAF50" },
        {
          label: "ランク＆ウィンドウ\n(RANK by salary)",
          type: "transform",
          color: "#2196F3",
        },
        { label: "出力データセット", type: "output", color: "#FF9800" },
      ],
    },
    domoQuiz: {
      tileSelectQuestion: "行を保持したままランキングを付けるには、どのタイルを使いますか？",
      tileSelectOptions: ["グループ化", "並べ替え", "ランク＆ウィンドウ", "数式"],
      tileSelectAnswer: 2,
      orderQuestion: "給与順のランクを付けるETLフローの正しい順番は？",
      orderItems: ["ランク＆ウィンドウ (RANK by salary)", "出力データセット", "入力データセット"],
      orderAnswer: [2, 0, 1],
      settingQuestion: "ランク＆ウィンドウタイルで部署内でのランキングを付ける場合、何を設定しますか？",
      settingOptions: ["フィルター条件にdepartment_idを指定", "パーティションにdepartment_idを指定", "グループキーにdepartment_idを指定"],
      settingAnswer: 1,
    },
  },
];
