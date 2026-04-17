"use client";

import initSqlJs, { Database } from "sql.js";

let db: Database | null = null;

export async function initDatabase(): Promise<Database> {
  if (db) return db;

  const SQL = await initSqlJs({
    locateFile: () => "/sql-wasm.wasm",
  });

  db = new SQL.Database();

  // Create sample tables
  db.run(`
    CREATE TABLE departments (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      location TEXT NOT NULL
    );
  `);

  db.run(`
    INSERT INTO departments (id, name, location) VALUES
    (1, '営業部', '東京'),
    (2, '開発部', '大阪'),
    (3, '人事部', '東京'),
    (4, 'マーケティング部', '福岡'),
    (5, '経理部', '東京');
  `);

  db.run(`
    CREATE TABLE employees (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      department_id INTEGER,
      salary INTEGER NOT NULL,
      hire_date TEXT NOT NULL,
      FOREIGN KEY (department_id) REFERENCES departments(id)
    );
  `);

  db.run(`
    INSERT INTO employees (id, name, department_id, salary, hire_date) VALUES
    (1, '田中太郎', 1, 450000, '2020-04-01'),
    (2, '鈴木花子', 2, 520000, '2019-07-15'),
    (3, '佐藤次郎', 1, 380000, '2021-10-01'),
    (4, '山田美咲', 3, 410000, '2020-01-10'),
    (5, '伊藤健一', 2, 600000, '2018-04-01'),
    (6, '渡辺さくら', 4, 470000, '2021-04-01'),
    (7, '高橋翔', 2, 480000, '2022-04-01'),
    (8, '中村あかり', 1, 350000, '2023-04-01'),
    (9, '小林大輔', 5, 420000, '2020-07-01'),
    (10, '加藤由美', 3, 390000, '2022-10-01');
  `);

  return db;
}

export function executeQuery(
  database: Database,
  sql: string
): { columns: string[]; values: (string | number | null)[][] } {
  const results = database.exec(sql);
  if (results.length === 0) {
    return { columns: [], values: [] };
  }
  return {
    columns: results[0].columns,
    values: results[0].values as (string | number | null)[][],
  };
}
