"use client";

import Link from "next/link";
import { useAppTheme, appColors, APP_ACCENT } from "@/lib/app-theme";

export default function AppHeader({ rightAction }: { rightAction?: React.ReactNode }) {
  const { mode, toggle } = useAppTheme();
  const c = appColors[mode];

  return (
    <header
      className="border-b"
      style={{ backgroundColor: c.headerBg, borderColor: c.headerBorder }}
    >
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-6 h-6" style={{ color: APP_ACCENT }} viewBox="0 0 24 24" fill="currentColor">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M7 10h10M7 14h6" stroke={mode === "dark" ? "white" : "#f8fafc"} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span className="font-bold text-lg" style={{ color: c.text }}>
            My Prairie Card
          </span>
        </Link>
        <div className="flex items-center gap-3">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggle}
            className="p-2 rounded-lg transition-colors cursor-pointer"
            style={{ color: c.textSecondary }}
            title={mode === "dark" ? "ライトモードに切替" : "ダークモードに切替"}
          >
            {mode === "dark" ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          {rightAction}
        </div>
      </div>
    </header>
  );
}
