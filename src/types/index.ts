export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  sqlConcept: string;
  sampleTables: string[];
  expectedQuery: string;
  expectedColumns: string[];
  hint: string;
  domoComparison: DomoComparison;
  domoQuiz: DomoQuiz;
}

export interface DomoComparison {
  tileName: string;
  tileIcon: string;
  description: string;
  steps: string[];
  advantage: string;
  flowTiles: FlowTile[];
}

export interface FlowTile {
  label: string;
  type: "input" | "transform" | "output";
  color: string;
}

export interface DomoQuiz {
  /** 「この操作に使うタイルはどれ？」形式 */
  tileSelectQuestion: string;
  tileSelectOptions: string[];
  tileSelectAnswer: number; // index
  /** 「正しい順番に並べよう」形式 */
  orderQuestion: string;
  orderItems: string[];
  orderAnswer: number[]; // correct index order
  /** 「この設定は正しい？」形式 */
  settingQuestion: string;
  settingOptions: string[];
  settingAnswer: number; // index
}

export interface QueryResult {
  columns: string[];
  values: (string | number | null)[][];
}
