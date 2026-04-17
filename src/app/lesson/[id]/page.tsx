"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { lessons } from "@/data/lessons";
import Sidebar from "@/components/Sidebar";
import SqlEditor from "@/components/SqlEditor";
import ResultTable from "@/components/ResultTable";
import DomoComparison from "@/components/DomoComparison";
import DomoQuiz from "@/components/DomoQuiz";
import { initDatabase, executeQuery } from "@/lib/sqlEngine";
import type { Database } from "sql.js";

const problemTexts: Record<number, string> = {
  1: "employeesテーブルから **名前(name)** と **給与(salary)** のみを取得するSELECT文を書いてください��",
  2: "employeesテーブルから **給与が45万円以上** の社員の名前と給与を取得してください。",
  3: "employeesテーブルから名前と給与を取得し、**給与の高い順** に並べ替えてください。",
  4: "employeesテーブルの **社員数**(employee_count) と **平均給与**(avg_salary) を計算して���ださい。",
  5: "**部署ごと** の社員数(count)と平均給���(avg_salary)を取得してください。",
  6: "employeesとdepartmentsテーブルを結合して、社員名・**部署名**(department_name)・給与を���得してください。",
  7: "departmentsテーブルから東京の部署とそれ以外の���署を **UNION ALL** で統合し、名前と所在地を取得してください。",
  8: "社員の給与を元に、50万以上を「高」、40万以上を「中」、それ以外を「低」として **salary_rank** カラムを作成してください。",
  9: "サブクエリを使って、**平均給与より高い** 社員の��前と給与を取得してくださ���。",
  10: "ウィンドウ関数を使って、全社員の名前・給与・**給与順のランク**(salary_rank)を取得してください。",
};

function renderBoldText(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-blue-400 font-semibold">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function LessonPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const router = useRouter();
  const lessonId = parseInt(id);
  const lesson = lessons.find((l) => l.id === lessonId);

  const [db, setDb] = useState<Database | null>(null);
  const [result, setResult] = useState<{
    columns: string[];
    values: (string | number | null)[][];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"sql" | "domo" | "domo-quiz">("sql");
  const [sampleData, setSampleData] = useState<{
    [key: string]: { columns: string[]; values: (string | number | null)[][] };
  }>({});

  useEffect(() => {
    const saved = localStorage.getItem("completedLessons");
    if (saved) setCompletedLessons(JSON.parse(saved));
  }, []);

  useEffect(() => {
    initDatabase().then((database) => {
      setDb(database);
      if (lesson) {
        const data: typeof sampleData = {};
        for (const table of lesson.sampleTables) {
          try {
            const res = executeQuery(
              database,
              `SELECT * FROM ${table} LIMIT 10`
            );
            data[table] = res;
          } catch {
            // ignore
          }
        }
        setSampleData(data);
      }
    });
  }, [lesson]);

  const markComplete = useCallback(
    (id: number) => {
      if (!completedLessons.includes(id)) {
        const updated = [...completedLessons, id];
        setCompletedLessons(updated);
        localStorage.setItem("completedLessons", JSON.stringify(updated));
      }
    },
    [completedLessons]
  );

  const handleExecute = useCallback(
    (sql: string) => {
      if (!db || !lesson) return;
      setError(null);
      setResult(null);
      setIsCorrect(null);

      try {
        const queryResult = executeQuery(db, sql);
        setResult(queryResult);

        const expectedResult = executeQuery(db, lesson.expectedQuery);
        const isMatch =
          JSON.stringify(queryResult.columns) ===
            JSON.stringify(expectedResult.columns) &&
          JSON.stringify(queryResult.values) ===
            JSON.stringify(expectedResult.values);

        const valuesMatch =
          queryResult.values.length === expectedResult.values.length &&
          JSON.stringify(queryResult.values) ===
            JSON.stringify(expectedResult.values);

        setIsCorrect(isMatch || valuesMatch);
        if (isMatch || valuesMatch) {
          markComplete(lesson.id);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "エラーが発生しました");
      }
    },
    [db, lesson, markComplete]
  );

  const resetState = () => {
    setResult(null);
    setError(null);
    setIsCorrect(null);
    setShowAnswer(false);
    setActiveTab("sql");
  };

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500">レッスンが見つかりません</p>
        </div>
      </div>
    );
  }

  const prevLesson = lessons.find((l) => l.id === lessonId - 1);
  const nextLesson = lessons.find((l) => l.id === lessonId + 1);

  return (
    <div className="min-h-screen flex bg-[#050510] relative">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-500/3 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-500/3 rounded-full blur-[100px]" />
      </div>

      <Sidebar
        completedLessons={completedLessons}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 min-w-0 relative z-10">
        {/* Top bar */}
        <div className="sticky top-0 z-30 backdrop-blur-xl bg-[#050510]/80 border-b border-white/5 px-5 py-3">
          <div className="max-w-4xl mx-auto flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/5 text-gray-500 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="M2 4h14M2 9h14M2 14h14"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => router.push("/")}
                className="text-gray-600 hover:text-gray-400 transition-colors"
              >
                Home
              </button>
              <svg
                className="w-3 h-3 text-gray-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
              <span className="text-gray-500 font-medium">
                Lesson {lesson.id}
              </span>
            </div>

            {/* Lesson step indicator */}
            <div className="hidden md:flex items-center gap-1 ml-auto">
              {lessons.map((l) => (
                <button
                  key={l.id}
                  onClick={() => {
                    resetState();
                    router.push(`/lesson/${l.id}`);
                  }}
                  className={`w-6 h-1 rounded-full transition-all duration-300 ${
                    l.id === lessonId
                      ? "bg-blue-500 w-8"
                      : completedLessons.includes(l.id)
                      ? "bg-green-500/40 hover:bg-green-500/60"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                  title={`Lesson ${l.id}: ${l.title}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 md:p-8 max-w-4xl mx-auto space-y-8">
          {/* Lesson Header */}
          <section className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-blue-500/10">
                <span className="text-sm font-bold text-blue-400">
                  {lesson.id}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-black text-white">
                  {lesson.title}
                </h2>
                <p className="text-sm text-gray-500">{lesson.subtitle}</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              {lesson.description}
            </p>
          </section>

          {/* SQL Syntax Card */}
          <section className="relative rounded-2xl overflow-hidden glass animate-fade-in-up">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            <div className="px-5 py-3 border-b border-white/5 flex items-center gap-2">
              <svg
                className="w-4 h-4 text-blue-400/60"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                SQL Syntax
              </span>
            </div>
            <pre className="text-blue-300/80 text-sm font-mono p-5 whitespace-pre-wrap leading-relaxed">
              {lesson.sqlConcept}
            </pre>
          </section>

          {/* Sample Data */}
          <section className="space-y-3 animate-fade-in-up">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                />
              </svg>
              <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">
                Sample Data
              </span>
            </div>
            {Object.entries(sampleData).map(([table, data]) => (
              <ResultTable
                key={table}
                columns={data.columns}
                values={data.values}
                title={`${table}`}
                maxRows={10}
              />
            ))}
          </section>

          {/* Problem Card */}
          <section className="relative rounded-2xl overflow-hidden animate-fade-in-up">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/3" />
            <div className="relative glass-strong rounded-2xl p-5 border border-blue-500/10">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-blue-500/15 flex items-center justify-center">
                  <svg
                    className="w-3.5 h-3.5 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Challenge
                </span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {renderBoldText(problemTexts[lesson.id] || "")}
              </p>
            </div>
          </section>

          {/* Tab Switcher */}
          <div className="flex items-center gap-1 p-1 rounded-2xl glass w-fit">
            <button
              onClick={() => setActiveTab("sql")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === "sql"
                  ? "bg-blue-500/15 text-blue-400 shadow-lg shadow-blue-500/5"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
              SQL Challenge
            </button>
            <button
              onClick={() => setActiveTab("domo")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === "domo"
                  ? "bg-orange-500/15 text-orange-400 shadow-lg shadow-orange-500/5"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              DOMO ETL
            </button>
            <button
              onClick={() => setActiveTab("domo-quiz")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === "domo-quiz"
                  ? "bg-green-500/15 text-green-400 shadow-lg shadow-green-500/5"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
              DOMO Quiz
            </button>
          </div>

          {/* SQL Tab */}
          {activeTab === "sql" && (
            <div className="space-y-5 animate-fade-in">
              <SqlEditor
                onExecute={handleExecute}
                onShowAnswer={() => setShowAnswer(!showAnswer)}
                isCorrect={isCorrect}
              />

              {error && (
                <div className="relative rounded-2xl overflow-hidden animate-fade-in">
                  <div className="absolute inset-0 bg-red-500/3" />
                  <div className="relative glass rounded-2xl p-4 border border-red-500/15 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-3.5 h-3.5 text-red-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </div>
                    <p className="text-red-400/80 text-sm font-mono leading-relaxed">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              {result && (
                <ResultTable
                  columns={result.columns}
                  values={result.values}
                  title="Result"
                />
              )}

              {showAnswer && (
                <div className="relative rounded-2xl overflow-hidden animate-fade-in">
                  <div className="absolute inset-0 bg-amber-500/3" />
                  <div className="relative glass rounded-2xl p-5 border border-amber-500/10">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-lg bg-amber-500/15 flex items-center justify-center">
                        <svg
                          className="w-3.5 h-3.5 text-amber-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                          />
                        </svg>
                      </div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                        Answer
                      </span>
                    </div>
                    <pre className="text-blue-300/80 text-sm font-mono bg-[#0a0a1a]/50 p-4 rounded-xl border border-white/5 overflow-x-auto">
                      {lesson.expectedQuery}
                    </pre>
                    <p className="text-xs text-gray-500 mt-3 flex items-center gap-1.5">
                      <svg
                        className="w-3 h-3 text-amber-500/50"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {lesson.hint}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* DOMO Tab */}
          {activeTab === "domo" && (
            <DomoComparison comparison={lesson.domoComparison} />
          )}

          {/* DOMO Quiz Tab */}
          {activeTab === "domo-quiz" && (
            <DomoQuiz
              quiz={lesson.domoQuiz}
              lessonId={lesson.id}
              onComplete={() => markComplete(lesson.id)}
            />
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/5 to-transparent absolute left-0 right-0" />
            {prevLesson ? (
              <button
                onClick={() => {
                  resetState();
                  router.push(`/lesson/${prevLesson.id}`);
                }}
                className="group flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/[0.02] transition-all"
              >
                <svg
                  className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-all group-hover:-translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                <div className="text-left">
                  <span className="text-[10px] text-gray-700 uppercase tracking-wider block">
                    Previous
                  </span>
                  <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {prevLesson.title}
                  </span>
                </div>
              </button>
            ) : (
              <div />
            )}
            {nextLesson ? (
              <button
                onClick={() => {
                  resetState();
                  router.push(`/lesson/${nextLesson.id}`);
                }}
                className="group flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/[0.02] transition-all"
              >
                <div className="text-right">
                  <span className="text-[10px] text-gray-700 uppercase tracking-wider block">
                    Next
                  </span>
                  <span className="text-sm text-blue-400 group-hover:text-blue-300 transition-colors">
                    {nextLesson.title}
                  </span>
                </div>
                <svg
                  className="w-4 h-4 text-blue-500/60 group-hover:text-blue-400 transition-all group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            ) : (
              <button
                onClick={() => router.push("/")}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-xl bg-green-500/10 border border-green-500/15 text-green-400 hover:bg-green-500/15 transition-all text-sm font-medium"
              >
                全レッスン完了！
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
