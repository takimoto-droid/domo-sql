"use client";

import { useState } from "react";
import { DomoQuiz as DomoQuizType } from "@/types";

interface DomoQuizProps {
  quiz: DomoQuizType;
  lessonId: number;
  onComplete: () => void;
}

export default function DomoQuiz({ quiz, onComplete }: DomoQuizProps) {
  const [tileAnswer, setTileAnswer] = useState<number | null>(null);
  const [tileChecked, setTileChecked] = useState(false);

  const [orderItems, setOrderItems] = useState(() =>
    quiz.orderItems.map((label, i) => ({ label, originalIndex: i }))
  );
  const [orderChecked, setOrderChecked] = useState(false);
  const [orderCorrect, setOrderCorrect] = useState(false);

  const [settingAnswer, setSettingAnswer] = useState<number | null>(null);
  const [settingChecked, setSettingChecked] = useState(false);

  const tileCorrect = tileAnswer === quiz.tileSelectAnswer;
  const settingCorrect = settingAnswer === quiz.settingAnswer;

  const allCorrect =
    tileChecked && tileCorrect &&
    orderChecked && orderCorrect &&
    settingChecked && settingCorrect;

  // Simple swap-based reordering
  const moveItem = (fromIndex: number, direction: "up" | "down") => {
    if (orderChecked) return;
    const toIndex = direction === "up" ? fromIndex - 1 : fromIndex + 1;
    if (toIndex < 0 || toIndex >= orderItems.length) return;
    const newItems = [...orderItems];
    [newItems[fromIndex], newItems[toIndex]] = [newItems[toIndex], newItems[fromIndex]];
    setOrderItems(newItems);
  };

  const checkOrder = () => {
    const currentOrder = orderItems.map((item) => item.originalIndex);
    const correct =
      JSON.stringify(currentOrder) === JSON.stringify(quiz.orderAnswer);
    setOrderCorrect(correct);
    setOrderChecked(true);
    if (correct && tileChecked && tileCorrect && settingChecked && settingCorrect) {
      onComplete();
    }
  };

  const checkTile = () => {
    setTileChecked(true);
    if (tileAnswer === quiz.tileSelectAnswer && orderChecked && orderCorrect && settingChecked && settingCorrect) {
      onComplete();
    }
  };

  const checkSetting = () => {
    setSettingChecked(true);
    if (settingAnswer === quiz.settingAnswer && tileChecked && tileCorrect && orderChecked && orderCorrect) {
      onComplete();
    }
  };

  // Check if all just became correct
  if (allCorrect) {
    // Will call onComplete via individual checks
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/10">
          <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          </svg>
        </div>
        <div>
          <h3 className="text-base font-bold text-white">DOMO ETL クイズ</h3>
          <p className="text-xs text-gray-500">3つの問題に全問正解しよう</p>
        </div>
        {/* Score */}
        <div className="ml-auto flex gap-1.5">
          {[
            tileChecked && tileCorrect,
            orderChecked && orderCorrect,
            settingChecked && settingCorrect,
          ].map((correct, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                correct
                  ? "bg-green-400 shadow-lg shadow-green-400/30"
                  : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Q1: Tile Select */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/3 to-transparent" />
        <div className="relative glass-strong rounded-2xl p-5 border border-orange-500/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-lg bg-orange-500/15 flex items-center justify-center text-[11px] font-bold text-orange-400">
              Q1
            </span>
            <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
              タイル選択
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">{quiz.tileSelectQuestion}</p>
          <div className="grid grid-cols-2 gap-2">
            {quiz.tileSelectOptions.map((option, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!tileChecked) setTileAnswer(i);
                }}
                disabled={tileChecked}
                className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-300 ${
                  tileChecked
                    ? i === quiz.tileSelectAnswer
                      ? "bg-green-500/15 border border-green-500/30 text-green-400"
                      : i === tileAnswer
                      ? "bg-red-500/15 border border-red-500/30 text-red-400"
                      : "bg-white/[0.02] border border-white/5 text-gray-600"
                    : tileAnswer === i
                    ? "bg-orange-500/10 border border-orange-500/30 text-orange-300"
                    : "bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/[0.04] hover:border-white/10"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {!tileChecked && tileAnswer !== null && (
            <button
              onClick={checkTile}
              className="mt-4 px-5 py-2 bg-orange-500/15 hover:bg-orange-500/25 text-orange-400 text-sm font-medium rounded-xl border border-orange-500/20 transition-all"
            >
              回答する
            </button>
          )}
          {tileChecked && (
            <div className={`mt-3 text-sm font-medium animate-success-pop ${tileCorrect ? "text-green-400" : "text-red-400"}`}>
              {tileCorrect ? "正解！" : `不正解 → 正解は「${quiz.tileSelectOptions[quiz.tileSelectAnswer]}」`}
            </div>
          )}
        </div>
      </div>

      {/* Q2: Order */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 to-transparent" />
        <div className="relative glass-strong rounded-2xl p-5 border border-blue-500/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-lg bg-blue-500/15 flex items-center justify-center text-[11px] font-bold text-blue-400">
              Q2
            </span>
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
              並べ替え
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">{quiz.orderQuestion}</p>
          <div className="space-y-2">
            {orderItems.map((item, i) => (
              <div
                key={item.originalIndex}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  orderChecked
                    ? orderCorrect
                      ? "bg-green-500/10 border border-green-500/20"
                      : "bg-red-500/5 border border-red-500/15"
                    : "glass border border-white/5"
                }`}
              >
                <span className="text-xs font-mono text-gray-600 w-4">
                  {i + 1}.
                </span>
                <span className="text-sm text-gray-300 flex-1">
                  {item.label}
                </span>
                {!orderChecked && (
                  <div className="flex flex-col gap-0.5">
                    <button
                      onClick={() => moveItem(i, "up")}
                      disabled={i === 0}
                      className="p-1 rounded hover:bg-white/10 text-gray-500 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent transition-all"
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => moveItem(i, "down")}
                      disabled={i === orderItems.length - 1}
                      className="p-1 rounded hover:bg-white/10 text-gray-500 hover:text-white disabled:opacity-20 disabled:hover:bg-transparent transition-all"
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          {!orderChecked && (
            <button
              onClick={checkOrder}
              className="mt-4 px-5 py-2 bg-blue-500/15 hover:bg-blue-500/25 text-blue-400 text-sm font-medium rounded-xl border border-blue-500/20 transition-all"
            >
              回答する
            </button>
          )}
          {orderChecked && (
            <div className={`mt-3 text-sm font-medium animate-success-pop ${orderCorrect ? "text-green-400" : "text-red-400"}`}>
              {orderCorrect
                ? "正解！正しい順番です"
                : `不正解 → 正しい順番: ${quiz.orderAnswer.map((i) => quiz.orderItems[i]).join(" → ")}`}
            </div>
          )}
        </div>
      </div>

      {/* Q3: Setting */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/3 to-transparent" />
        <div className="relative glass-strong rounded-2xl p-5 border border-purple-500/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-lg bg-purple-500/15 flex items-center justify-center text-[11px] font-bold text-purple-400">
              Q3
            </span>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
              知識問題
            </span>
          </div>
          <p className="text-sm text-gray-300 mb-4">{quiz.settingQuestion}</p>
          <div className="space-y-2">
            {quiz.settingOptions.map((option, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!settingChecked) setSettingAnswer(i);
                }}
                disabled={settingChecked}
                className={`w-full px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-300 ${
                  settingChecked
                    ? i === quiz.settingAnswer
                      ? "bg-green-500/15 border border-green-500/30 text-green-400"
                      : i === settingAnswer
                      ? "bg-red-500/15 border border-red-500/30 text-red-400"
                      : "bg-white/[0.02] border border-white/5 text-gray-600"
                    : settingAnswer === i
                    ? "bg-purple-500/10 border border-purple-500/30 text-purple-300"
                    : "bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/[0.04] hover:border-white/10"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {!settingChecked && settingAnswer !== null && (
            <button
              onClick={checkSetting}
              className="mt-4 px-5 py-2 bg-purple-500/15 hover:bg-purple-500/25 text-purple-400 text-sm font-medium rounded-xl border border-purple-500/20 transition-all"
            >
              回答する
            </button>
          )}
          {settingChecked && (
            <div className={`mt-3 text-sm font-medium animate-success-pop ${settingCorrect ? "text-green-400" : "text-red-400"}`}>
              {settingCorrect ? "正解！" : `不正解 → 正解は「${quiz.settingOptions[quiz.settingAnswer]}」`}
            </div>
          )}
        </div>
      </div>

      {/* All correct banner */}
      {allCorrect && (
        <div className="relative rounded-2xl overflow-hidden animate-success-pop">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10" />
          <div className="relative glass-strong rounded-2xl p-6 border border-green-500/20 text-center">
            <div className="text-3xl mb-2">🎉</div>
            <h4 className="text-lg font-bold text-green-400 mb-1">
              全問正解！
            </h4>
            <p className="text-sm text-green-300/60">
              DOMO ETLの操作をマスターしました
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
