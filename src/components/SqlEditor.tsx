"use client";

import { useState } from "react";

interface SqlEditorProps {
  onExecute: (sql: string) => void;
  onShowAnswer: () => void;
  isCorrect: boolean | null;
  defaultValue?: string;
}

export default function SqlEditor({
  onExecute,
  onShowAnswer,
  isCorrect,
  defaultValue = "",
}: SqlEditorProps) {
  const [sql, setSql] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  const handleExecute = () => {
    if (sql.trim()) {
      onExecute(sql.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      handleExecute();
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      setSql(sql.substring(0, start) + "  " + sql.substring(end));
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div
      className={`relative rounded-2xl overflow-hidden transition-all duration-500 ${
        isFocused ? "glow-blue" : ""
      }`}
    >
      {/* Gradient border */}
      <div className="absolute inset-0 rounded-2xl border-gradient" />

      <div className="relative glass-strong rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3">
            {/* Terminal dots */}
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs text-gray-500 font-mono tracking-wider">
              SQL EDITOR
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-600">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono">
              Ctrl
            </kbd>
            <span>+</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 font-mono">
              Enter
            </kbd>
            <span className="ml-1">で実行</span>
          </div>
        </div>

        {/* Editor */}
        <div className="relative">
          {/* Line numbers gutter */}
          <div className="absolute left-0 top-0 bottom-0 w-10 bg-white/[0.02] border-r border-white/5 flex flex-col items-center pt-4 text-[11px] text-gray-700 font-mono leading-[21px] select-none pointer-events-none">
            {Array.from(
              { length: Math.max(sql.split("\n").length, 5) },
              (_, i) => (
                <span key={i}>{i + 1}</span>
              )
            )}
          </div>
          <textarea
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent text-blue-300 font-mono text-sm pl-14 pr-5 py-4 min-h-[140px] resize-y focus:outline-none leading-[21px] placeholder:text-gray-700"
            placeholder="SELECT文を入力してください..."
            spellCheck={false}
          />
        </div>

        {/* Actions */}
        <div className="px-5 py-3 flex items-center gap-3 border-t border-white/5">
          <button
            onClick={handleExecute}
            className="group flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:scale-110"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            実行
          </button>
          <button
            onClick={() => setSql("")}
            className="px-4 py-2 text-gray-500 hover:text-gray-300 text-sm rounded-xl hover:bg-white/5 transition-all duration-200"
          >
            クリア
          </button>
          <button
            onClick={onShowAnswer}
            className="px-4 py-2 text-amber-500/70 hover:text-amber-400 text-sm rounded-xl hover:bg-amber-500/5 transition-all duration-200 flex items-center gap-1.5"
          >
            <svg
              className="w-3.5 h-3.5"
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
            模範解答
          </button>

          {/* Result indicator */}
          {isCorrect !== null && (
            <div className="ml-auto animate-success-pop">
              {isCorrect ? (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20">
                  <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-green-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-bold text-green-400">
                    正解！
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20">
                  <span className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-red-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-red-400">
                    もう一度
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
