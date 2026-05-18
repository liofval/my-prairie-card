"use client";

import { useState, useEffect } from "react";
import { Profile, SocialLink, ContentCard } from "@/lib/types";
import { v4 as uuidv4 } from "uuid";
import { presetThemes } from "@/lib/themes";
import AppHeader from "@/components/AppHeader";
import { useAppTheme, appColors, APP_ACCENT, APP_ACCENT_HOVER } from "@/lib/app-theme";

const SOCIAL_PLATFORMS = [
  "Instagram",
  "X",
  "Facebook",
  "LinkedIn",
  "YouTube",
  "GitHub",
  "note",
  "LINE",
];

export default function DashboardPage() {
  const { mode } = useAppTheme();
  const c = appColors[mode];

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [editing, setEditing] = useState<Profile | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);
  const [nfcUrl, setNfcUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchProfiles();
  }, []);

  async function fetchProfiles() {
    const res = await fetch("/api/profiles");
    const data = await res.json();
    setProfiles(data);
    setLoading(false);
  }

  function showMessage(text: string, type: "success" | "error") {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  }

  function startNew() {
    setEditing({
      id: "",
      username: "",
      displayName: "",
      tagline: "",
      bio: "",
      avatarUrl: "",
      email: "",
      phone: "",
      website: "",
      company: "",
      jobTitle: "",
      socialLinks: [],
      contentCards: [],
      themeId: "dark",
      createdAt: "",
      updatedAt: "",
    });
    setIsNew(true);
    setNfcUrl(null);
  }

  function startEdit(profile: Profile) {
    setEditing({ ...profile });
    setIsNew(false);
    setNfcUrl(`${window.location.origin}/u/${profile.username}`);
  }

  async function handleSave() {
    if (!editing) return;
    if (!editing.username || !editing.displayName) {
      showMessage("ユーザー名と表示名は必須です", "error");
      return;
    }
    setSaving(true);
    try {
      let res;
      if (isNew) {
        res = await fetch("/api/profiles", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        });
      } else {
        res = await fetch(`/api/profiles/${editing.username}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing),
        });
      }
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error);
      }
      const saved = await res.json();
      showMessage("保存しました!", "success");
      setNfcUrl(`${window.location.origin}/u/${saved.username}`);
      setEditing(saved);
      setIsNew(false);
      fetchProfiles();
    } catch (e) {
      showMessage(
        e instanceof Error ? e.message : "保存に失敗しました",
        "error"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(profile: Profile) {
    if (!confirm(`「${profile.displayName}」を削除しますか？`)) return;
    await fetch(`/api/profiles/${profile.username}`, { method: "DELETE" });
    showMessage("削除しました", "success");
    setEditing(null);
    fetchProfiles();
  }

  function addSocialLink() {
    if (!editing) return;
    setEditing({
      ...editing,
      socialLinks: [
        ...editing.socialLinks,
        { platform: "Instagram", url: "", label: "" },
      ],
    });
  }

  function updateSocialLink(index: number, field: keyof SocialLink, value: string) {
    if (!editing) return;
    const links = [...editing.socialLinks];
    links[index] = { ...links[index], [field]: value };
    if (field === "platform" && !links[index].label) {
      links[index].label = value;
    }
    setEditing({ ...editing, socialLinks: links });
  }

  function removeSocialLink(index: number) {
    if (!editing) return;
    setEditing({
      ...editing,
      socialLinks: editing.socialLinks.filter((_, i) => i !== index),
    });
  }

  function addContentCard() {
    if (!editing) return;
    setEditing({
      ...editing,
      contentCards: [
        ...editing.contentCards,
        { id: uuidv4(), title: "", description: "", imageUrl: "", linkUrl: "" },
      ],
    });
  }

  function updateContentCard(index: number, field: keyof ContentCard, value: string) {
    if (!editing) return;
    const cards = [...editing.contentCards];
    cards[index] = { ...cards[index], [field]: value };
    setEditing({ ...editing, contentCards: cards });
  }

  function removeContentCard(index: number) {
    if (!editing) return;
    setEditing({
      ...editing,
      contentCards: editing.contentCards.filter((_, i) => i !== index),
    });
  }

  // Shorthand styles for inputs
  const inputCls = "w-full rounded-lg px-3 py-2 text-sm border";
  const inputStyle = { backgroundColor: c.bg, borderColor: c.border, color: c.text };
  const sectionStyle = { backgroundColor: c.surface };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: c.bg }}>
        <div style={{ color: c.textSecondary }}>読み込み中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: c.bg, color: c.text }}>
      <AppHeader
        rightAction={
          <button
            onClick={startNew}
            className="text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
            style={{ backgroundColor: APP_ACCENT }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT_HOVER)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT)}
          >
            + 新規作成
          </button>
        }
      />

      {/* Message */}
      {message && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg text-sm font-medium shadow-lg ${
            message.type === "success"
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-8">
        {!editing ? (
          <>
            <h2 className="text-xl font-bold mb-6">プロフィール一覧</h2>
            {profiles.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">📇</div>
                <p className="text-lg mb-6" style={{ color: c.textSecondary }}>
                  まだプロフィールがありません
                </p>
                <button
                  onClick={startNew}
                  className="text-white px-6 py-3 rounded-lg font-medium transition-colors cursor-pointer"
                  style={{ backgroundColor: APP_ACCENT }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT_HOVER)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT)}
                >
                  最初のプロフィールを作成
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {profiles.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl p-5 transition-colors cursor-pointer"
                    style={{ backgroundColor: c.surface }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = c.surfaceHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = c.surface)}
                    onClick={() => startEdit(p)}
                  >
                    <div className="flex items-center gap-4">
                      {p.avatarUrl ? (
                        <img
                          src={p.avatarUrl}
                          alt=""
                          className="w-14 h-14 rounded-xl object-cover"
                        />
                      ) : (
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: c.border }}
                        >
                          <svg className="w-7 h-7" style={{ color: c.textSecondary }} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        {p.tagline && (
                          <p className="text-xs" style={{ color: APP_ACCENT }}>{p.tagline}</p>
                        )}
                        <h3 className="font-bold truncate">{p.displayName}</h3>
                        <p className="text-xs" style={{ color: c.textSecondary }}>@{p.username}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-xs" style={{ color: c.textSecondary }}>
                      <span>/u/{p.username}</span>
                      <span>·</span>
                      <span>SNS {p.socialLinks.length}件</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {/* Editor */}
            <div className="flex items-center gap-4 mb-6">
              <button
                onClick={() => {
                  setEditing(null);
                  setNfcUrl(null);
                }}
                className="transition-colors cursor-pointer"
                style={{ color: c.textSecondary }}
              >
                ← 戻る
              </button>
              <h2 className="text-xl font-bold">
                {isNew ? "新規プロフィール" : "プロフィール編集"}
              </h2>
            </div>

            {/* NFC URL Display */}
            {nfcUrl && (
              <div className="bg-[#1e3a2f] border border-green-700 rounded-xl p-5 mb-6">
                <h3 className="text-green-400 font-bold text-sm mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  NFCタグに書き込むURL
                </h3>
                <div className="flex items-center gap-2">
                  <code className="bg-[#0d1f17] px-3 py-2 rounded-lg text-green-300 text-sm flex-1 overflow-x-auto">
                    {nfcUrl}
                  </code>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(nfcUrl);
                      showMessage("URLをコピーしました", "success");
                    }}
                    className="bg-green-700 hover:bg-green-600 text-white px-3 py-2 rounded-lg text-sm transition-colors flex-shrink-0 cursor-pointer"
                  >
                    コピー
                  </button>
                </div>
                <p className="text-green-600 text-xs mt-2">
                  このURLをNFCタグに書き込んでください。スマホをかざすとプロフィールが表示されます。
                </p>
                <a
                  href={nfcUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-green-400 hover:text-green-300 text-sm underline"
                >
                  プレビューを開く →
                </a>
              </div>
            )}

            <div className="space-y-6">
              {/* Basic Info */}
              <section className="rounded-xl p-5" style={sectionStyle}>
                <h3 className="font-bold mb-4" style={{ color: APP_ACCENT }}>基本情報</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>
                      ユーザー名 *
                    </label>
                    <div className="flex items-center">
                      <span className="text-sm mr-1" style={{ color: c.textSecondary }}>/u/</span>
                      <input
                        type="text"
                        value={editing.username}
                        onChange={(e) =>
                          setEditing({ ...editing, username: e.target.value })
                        }
                        placeholder="username"
                        className={inputCls}
                        style={inputStyle}
                        disabled={!isNew}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>
                      表示名 *
                    </label>
                    <input
                      type="text"
                      value={editing.displayName}
                      onChange={(e) =>
                        setEditing({ ...editing, displayName: e.target.value })
                      }
                      placeholder="山田太郎"
                      className={inputCls}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>
                      肩書き / キャッチフレーズ
                    </label>
                    <input
                      type="text"
                      value={editing.tagline}
                      onChange={(e) =>
                        setEditing({ ...editing, tagline: e.target.value })
                      }
                      placeholder="Webエンジニア"
                      className={inputCls}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>
                      アバター画像URL
                    </label>
                    <input
                      type="text"
                      value={editing.avatarUrl}
                      onChange={(e) =>
                        setEditing({ ...editing, avatarUrl: e.target.value })
                      }
                      placeholder="https://example.com/avatar.jpg"
                      className={inputCls}
                      style={inputStyle}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>
                      自己紹介
                    </label>
                    <textarea
                      value={editing.bio}
                      onChange={(e) =>
                        setEditing({ ...editing, bio: e.target.value })
                      }
                      placeholder="自己紹介を入力..."
                      rows={4}
                      className={`${inputCls} resize-none`}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </section>

              {/* Contact Info */}
              <section className="rounded-xl p-5" style={sectionStyle}>
                <h3 className="font-bold mb-4" style={{ color: APP_ACCENT }}>連絡先</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>メール</label>
                    <input type="email" value={editing.email} onChange={(e) => setEditing({ ...editing, email: e.target.value })} placeholder="mail@example.com" className={inputCls} style={inputStyle} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>電話番号</label>
                    <input type="tel" value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} placeholder="090-1234-5678" className={inputCls} style={inputStyle} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>Webサイト</label>
                    <input type="url" value={editing.website} onChange={(e) => setEditing({ ...editing, website: e.target.value })} placeholder="https://example.com" className={inputCls} style={inputStyle} />
                  </div>
                  <div>
                    <label className="block text-xs mb-1" style={{ color: c.textSecondary }}>会社名</label>
                    <input type="text" value={editing.company} onChange={(e) => setEditing({ ...editing, company: e.target.value })} placeholder="株式会社〇〇" className={inputCls} style={inputStyle} />
                  </div>
                </div>
              </section>

              {/* Theme Selector */}
              <section className="rounded-xl p-5" style={sectionStyle}>
                <h3 className="font-bold mb-4" style={{ color: APP_ACCENT }}>カラーテーマ</h3>
                <div className="grid grid-cols-5 gap-3">
                  {presetThemes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() =>
                        setEditing({ ...editing, themeId: t.id })
                      }
                      className={`rounded-xl p-2 flex flex-col items-center gap-1.5 border-2 transition-all cursor-pointer ${
                        (editing.themeId || "dark") === t.id
                          ? "scale-105"
                          : "border-transparent"
                      }`}
                      style={{
                        borderColor: (editing.themeId || "dark") === t.id ? APP_ACCENT : "transparent",
                      }}
                      onMouseEnter={(e) => {
                        if ((editing.themeId || "dark") !== t.id)
                          e.currentTarget.style.borderColor = c.border;
                      }}
                      onMouseLeave={(e) => {
                        if ((editing.themeId || "dark") !== t.id)
                          e.currentTarget.style.borderColor = "transparent";
                      }}
                    >
                      <div
                        className="w-full aspect-[91/55] rounded-lg overflow-hidden relative"
                        style={{ backgroundColor: t.bg }}
                      >
                        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: t.accent }} />
                        <div className="p-1.5">
                          <div className="w-4 h-0.5 rounded mb-0.5" style={{ backgroundColor: t.accent }} />
                          <div className="w-6 h-1 rounded mb-1" style={{ backgroundColor: t.text }} />
                          <div className="w-full h-1 rounded" style={{ backgroundColor: t.subtext, opacity: 0.5 }} />
                        </div>
                      </div>
                      <span className="text-[10px]" style={{ color: c.textSecondary }}>
                        {t.name}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Custom accent color */}
                <div className="mt-4 pt-4" style={{ borderTop: `1px solid ${c.border}` }}>
                  <label className="block text-xs mb-2" style={{ color: c.textSecondary }}>
                    アクセントカラーをカスタマイズ
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={
                        editing.customTheme?.accent ||
                        presetThemes.find((t) => t.id === (editing.themeId || "dark"))?.accent ||
                        "#ff6b9d"
                      }
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          customTheme: { ...editing.customTheme, accent: e.target.value },
                        })
                      }
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border"
                      style={{ borderColor: c.border }}
                    />
                    <span className="text-xs font-mono" style={{ color: c.textSecondary }}>
                      {editing.customTheme?.accent ||
                        presetThemes.find((t) => t.id === (editing.themeId || "dark"))?.accent ||
                        "#ff6b9d"}
                    </span>
                    {editing.customTheme?.accent && (
                      <button
                        onClick={() => {
                          const { accent, ...rest } = editing.customTheme || {};
                          const hasOther = Object.keys(rest).length > 0;
                          setEditing({ ...editing, customTheme: hasOther ? rest : undefined });
                        }}
                        className="text-xs cursor-pointer" style={{ color: c.textSecondary }}
                      >
                        リセット
                      </button>
                    )}
                  </div>
                </div>
              </section>

              {/* Social Links */}
              <section className="rounded-xl p-5" style={sectionStyle}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold" style={{ color: APP_ACCENT }}>SNSリンク</h3>
                  <button onClick={addSocialLink} className="text-sm transition-colors cursor-pointer" style={{ color: APP_ACCENT }}>
                    + 追加
                  </button>
                </div>
                {editing.socialLinks.length === 0 && (
                  <p className="text-sm" style={{ color: c.textSecondary }}>SNSリンクがありません</p>
                )}
                <div className="space-y-3">
                  {editing.socialLinks.map((link, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <select value={link.platform} onChange={(e) => updateSocialLink(i, "platform", e.target.value)} className="rounded-lg px-2 py-2 text-sm w-28 border" style={inputStyle}>
                        {SOCIAL_PLATFORMS.map((p) => (<option key={p} value={p}>{p}</option>))}
                      </select>
                      <input type="text" value={link.url} onChange={(e) => updateSocialLink(i, "url", e.target.value)} placeholder="https://..." className={`flex-1 ${inputCls}`} style={inputStyle} />
                      <input type="text" value={link.label} onChange={(e) => updateSocialLink(i, "label", e.target.value)} placeholder="表示名" className={`w-24 ${inputCls}`} style={inputStyle} />
                      <button onClick={() => removeSocialLink(i)} className="text-red-400 hover:text-red-300 text-lg px-2 cursor-pointer">×</button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Content Cards */}
              <section className="rounded-xl p-5" style={sectionStyle}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold" style={{ color: APP_ACCENT }}>コンテンツカード</h3>
                  <button onClick={addContentCard} className="text-sm transition-colors cursor-pointer" style={{ color: APP_ACCENT }}>
                    + 追加
                  </button>
                </div>
                {editing.contentCards.length === 0 && (
                  <p className="text-sm" style={{ color: c.textSecondary }}>コンテンツカードがありません</p>
                )}
                <div className="space-y-4">
                  {editing.contentCards.map((card, i) => (
                    <div key={card.id} className="rounded-lg p-4 border" style={{ backgroundColor: c.bg, borderColor: c.border }}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs" style={{ color: c.textSecondary }}>カード {i + 1}</span>
                        <button onClick={() => removeContentCard(i)} className="text-red-400 hover:text-red-300 text-sm cursor-pointer">削除</button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input type="text" value={card.title} onChange={(e) => updateContentCard(i, "title", e.target.value)} placeholder="タイトル" className={inputCls} style={{ backgroundColor: c.surface, borderColor: c.border, color: c.text }} />
                        <input type="text" value={card.linkUrl || ""} onChange={(e) => updateContentCard(i, "linkUrl", e.target.value)} placeholder="リンクURL" className={inputCls} style={{ backgroundColor: c.surface, borderColor: c.border, color: c.text }} />
                        <input type="text" value={card.imageUrl || ""} onChange={(e) => updateContentCard(i, "imageUrl", e.target.value)} placeholder="画像URL" className={inputCls} style={{ backgroundColor: c.surface, borderColor: c.border, color: c.text }} />
                        <input type="text" value={card.description} onChange={(e) => updateContentCard(i, "description", e.target.value)} placeholder="説明文" className={inputCls} style={{ backgroundColor: c.surface, borderColor: c.border, color: c.text }} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Actions */}
              <div className="flex items-center justify-between">
                <div>
                  {!isNew && (
                    <button onClick={() => handleDelete(editing)} className="text-red-400 hover:text-red-300 text-sm transition-colors cursor-pointer">
                      このプロフィールを削除
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setEditing(null); setNfcUrl(null); }}
                    className="px-5 py-2.5 rounded-lg text-sm border transition-colors cursor-pointer"
                    style={{ color: c.textSecondary, borderColor: c.border }}
                  >
                    キャンセル
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 cursor-pointer"
                    style={{ backgroundColor: APP_ACCENT }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT_HOVER)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = APP_ACCENT)}
                  >
                    {saving ? "保存中..." : "保存する"}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
