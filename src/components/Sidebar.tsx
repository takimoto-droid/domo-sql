"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { lessons } from "@/data/lessons";

interface SidebarProps {
  completedLessons: number[];
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  completedLessons,
  isOpen,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const progress = Math.round(
    (completedLessons.length / lessons.length) * 100
  );

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-[280px] z-50 transform transition-transform duration-300 ease-out lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full bg-[#0a0a1a]/95 backdrop-blur-xl border-r border-white/5 flex flex-col">
          {/* Logo area */}
          <div className="p-5 pb-4">
            <Link href="/" className="block group" onClick={onClose}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <div>
                  <h1 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    SQL × DOMO道場
                  </h1>
                  <p className="text-[10px] text-gray-600 tracking-wide">
                    HANDS-ON LEARNING
                  </p>
                </div>
              </div>
            </Link>

            {/* Progress */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-600 uppercase tracking-wider font-medium">
                  Progress
                </span>
                <span className="text-[10px] text-gray-500 font-mono">
                  {completedLessons.length}/{lessons.length}
                </span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

          {/* Nav */}
          <nav className="flex-1 p-3 overflow-y-auto">
            <div className="space-y-0.5">
              {lessons.map((lesson) => {
                const isActive = pathname === `/lesson/${lesson.id}`;
                const isCompleted = completedLessons.includes(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    href={`/lesson/${lesson.id}`}
                    onClick={onClose}
                    className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-blue-500/10 border border-blue-500/20"
                        : "hover:bg-white/3 border border-transparent"
                    }`}
                  >
                    {/* Number */}
                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold transition-all duration-200 ${
                        isCompleted
                          ? "bg-green-500/15 text-green-400"
                          : isActive
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-white/5 text-gray-600 group-hover:text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <svg
                          className="w-3.5 h-3.5"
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
                      ) : (
                        lesson.id
                      )}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-[13px] font-medium truncate transition-colors ${
                          isActive
                            ? "text-blue-400"
                            : "text-gray-400 group-hover:text-gray-300"
                        }`}
                      >
                        {lesson.title}
                      </div>
                      <div className="text-[10px] text-gray-600 truncate">
                        {lesson.subtitle}
                      </div>
                    </div>
                    {isActive && (
                      <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-white/5">
            <div className="text-[10px] text-gray-700 text-center">
              SQL × DOMO道場 v1.0
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
