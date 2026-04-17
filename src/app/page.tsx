"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { lessons } from "@/data/lessons";

export default function Home() {
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("completedLessons");
    if (saved) setCompletedLessons(JSON.parse(saved));
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#050510] relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/3 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
      </div>

      {/* Hero */}
      <header className="relative z-10">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-gray-400 tracking-wide">
              10 LESSONS / HANDS-ON / INTERACTIVE
            </span>
          </div>

          {/* Title */}
          <h1
            className={`text-5xl md:text-7xl font-black tracking-tight mb-6 transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="text-gradient">SQL</span>
            <span className="text-white/20 mx-3">×</span>
            <span className="text-gradient-orange">DOMO</span>
            <span className="block text-3xl md:text-4xl text-white/90 mt-2 font-bold">
              道場
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            SQLの基礎を<span className="text-blue-400 font-medium">最短</span>
            で学びながら、DOMOの
            <span className="text-orange-400 font-medium">Magic ETL</span>
            の便利さを体験しよう
          </p>

          {/* Stats */}
          <div
            className={`flex items-center justify-center gap-8 md:gap-12 mb-10 transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {[
              {
                color: "blue",
                label: "レッスン",
                value: lessons.length,
                dotClass: "bg-blue-400",
              },
              {
                color: "green",
                label: "完了",
                value: completedLessons.length,
                dotClass: "bg-green-400",
              },
              {
                color: "orange",
                label: "DOMO比較",
                value: lessons.length,
                dotClass: "bg-orange-400",
              },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${stat.dotClass}`}
                  />
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div
            className={`max-w-sm mx-auto transition-all duration-700 delay-[400ms] ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span>Progress</span>
              <span>
                {Math.round(
                  (completedLessons.length / lessons.length) * 100
                )}
                %
              </span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 transition-all duration-1000 ease-out animate-gradient-x"
                style={{
                  width: `${(completedLessons.length / lessons.length) * 100}%`,
                  backgroundSize: "200% 200%",
                }}
              />
            </div>
          </div>

          {/* CTA */}
          <div
            className={`mt-10 transition-all duration-700 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/lesson/1"
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5"
            >
              学習をはじめる
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Lesson Cards */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">
            Lessons
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {lessons.map((lesson, index) => {
            const isCompleted = completedLessons.includes(lesson.id);
            return (
              <Link
                key={lesson.id}
                href={`/lesson/${lesson.id}`}
                className={`group relative block rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1 ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: mounted
                    ? `${600 + index * 60}ms`
                    : "0ms",
                }}
              >
                {/* Card bg */}
                <div className="absolute inset-0 glass rounded-2xl" />
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    isCompleted
                      ? "bg-gradient-to-br from-green-500/5 to-transparent"
                      : "bg-gradient-to-br from-blue-500/5 to-transparent"
                  }`}
                />

                <div className="relative p-5 flex items-start gap-4">
                  {/* Number badge */}
                  <div
                    className={`relative flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all duration-300 group-hover:scale-110 ${
                      isCompleted
                        ? "bg-green-500/15 text-green-400 shadow-lg shadow-green-500/10"
                        : "bg-white/5 text-gray-400 group-hover:bg-blue-500/15 group-hover:text-blue-400"
                    }`}
                  >
                    {isCompleted ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      <span className="text-base">{lesson.id}</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                        {lesson.title}
                      </h2>
                      <span className="text-xs text-gray-600">
                        {lesson.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
                      {lesson.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-blue-500/8 text-blue-400/80 border border-blue-500/10 font-medium tracking-wide">
                        SQL
                      </span>
                      <svg
                        className="w-3 h-3 text-gray-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5"
                        />
                      </svg>
                      <span className="text-[10px] px-2.5 py-1 rounded-full bg-orange-500/8 text-orange-400/80 border border-orange-500/10 font-medium tracking-wide">
                        {lesson.domoComparison.tileName}
                      </span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <svg
                    className="w-5 h-5 text-gray-700 group-hover:text-blue-400 transition-all duration-300 group-hover:translate-x-1 flex-shrink-0 mt-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>

        {/* How it works */}
        <section className="mt-24">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">
              How it works
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                ),
                title: "SQLを書く",
                desc: "各レッスンで構文を理解し、ブラウザ上でクエリを実行",
                color: "blue",
              },
              {
                step: "02",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                ),
                title: "DOMOと比較",
                desc: "同じ操作をMagic ETLではどうやるか、フロー図で確認",
                color: "purple",
              },
              {
                step: "03",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "ETLの凄さを実感",
                desc: "コードなしでデータ加工できるDOMOの便利さを体感",
                color: "orange",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    item.color === "blue"
                      ? "bg-gradient-to-br from-blue-500/5 to-transparent"
                      : item.color === "purple"
                      ? "bg-gradient-to-br from-purple-500/5 to-transparent"
                      : "bg-gradient-to-br from-orange-500/5 to-transparent"
                  }`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        item.color === "blue"
                          ? "bg-blue-500/10 text-blue-400"
                          : item.color === "purple"
                          ? "bg-purple-500/10 text-purple-400"
                          : "bg-orange-500/10 text-orange-400"
                      }`}
                    >
                      {item.icon}
                    </div>
                    <span className="text-[10px] text-gray-700 font-mono tracking-widest">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-white mb-2 text-lg">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-24 text-center">
          <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-8" />
          <p className="text-xs text-gray-700">
            SQL × DOMO道場 - Built for DOMO learners
          </p>
        </footer>
      </main>
    </div>
  );
}
