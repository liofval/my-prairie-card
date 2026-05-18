"use client";

import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import { useAppTheme, appColors, APP_ACCENT, APP_ACCENT_HOVER } from "@/lib/app-theme";

export default function Home() {
  const { mode } = useAppTheme();
  const c = appColors[mode];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: c.bg, color: c.text }}>
      <AppHeader
        rightAction={
          <Link
            href="/dashboard"
            className="text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: APP_ACCENT }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT_HOVER)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT)}
          >
            ダッシュボード
          </Link>
        }
      />

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-2xl text-center">
          <div className="mb-8 mt-16">
            <div
              className="inline-flex items-center justify-center w-24 h-24 rounded-2xl mb-6"
              style={{ backgroundColor: c.surface }}
            >
              <svg className="w-14 h-14" style={{ color: APP_ACCENT }} viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M7 10h10M7 14h6" stroke={mode === "dark" ? "white" : c.bg} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              スマホをかざすだけの
              <br />
              <span style={{ color: APP_ACCENT }}>デジタル名刺</span>
            </h1>
            <p className="text-lg leading-relaxed max-w-md mx-auto" style={{ color: c.textSecondary }}>
              NFCタグにURLを書き込むだけ。
              <br />
              あなたのプロフィールページをいつでも更新可能。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="text-white px-8 py-3.5 rounded-full font-medium text-base transition-colors"
              style={{ backgroundColor: APP_ACCENT }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT_HOVER)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT)}
            >
              プロフィールを作成する
            </Link>
          </div>

          {/* Features */}
          <div className="mt-20 grid sm:grid-cols-3 gap-8 text-left">
            <div className="rounded-xl p-6" style={{ backgroundColor: c.surface }}>
              <div className="text-3xl mb-3">📱</div>
              <h3 className="font-bold mb-2">アプリ不要</h3>
              <p className="text-sm" style={{ color: c.textSecondary }}>
                スマホをかざすだけでプロフィールページが開きます。相手にアプリのインストールは不要です。
              </p>
            </div>
            <div className="rounded-xl p-6" style={{ backgroundColor: c.surface }}>
              <div className="text-3xl mb-3">✏️</div>
              <h3 className="font-bold mb-2">いつでも編集</h3>
              <p className="text-sm" style={{ color: c.textSecondary }}>
                名刺を作り直す必要はありません。ダッシュボードからいつでも情報を更新できます。
              </p>
            </div>
            <div className="rounded-xl p-6" style={{ backgroundColor: c.surface }}>
              <div className="text-3xl mb-3">🔗</div>
              <h3 className="font-bold mb-2">SNS連携</h3>
              <p className="text-sm" style={{ color: c.textSecondary }}>
                Instagram、X、Facebook、LINEなど、あらゆるSNSのリンクをまとめて共有できます。
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm" style={{ color: c.textSecondary }}>
        My Prairie Card
      </footer>
    </div>
  );
}
