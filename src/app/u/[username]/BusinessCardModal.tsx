"use client";

import { useState } from "react";

interface BusinessCardModalProps {
  displayName: string;
  tagline: string;
  company: string;
  jobTitle: string;
  email: string;
  phone: string;
  website: string;
  avatarUrl: string;
  username: string;
  profileUrl: string;
  accent: string;
  isDark: boolean;
}

export default function BusinessCardModal(props: BusinessCardModalProps) {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => {
          setOpen(true);
          setFlipped(false);
        }}
        className="w-full rounded-full py-4 px-6 flex items-center justify-center gap-3 font-medium text-base mb-8 transition-opacity hover:opacity-90 cursor-pointer"
        style={{
          backgroundColor: props.isDark ? "#ffffff" : props.accent,
          color: props.isDark ? "#2b2b2b" : "#ffffff",
        }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="2" y="3" width="20" height="18" rx="2" strokeWidth="2" />
          <path d="M8 7h8M8 11h5" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="15" r="2" strokeWidth="2" />
        </svg>
        名刺情報の保存
      </button>

      {/* Modal Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal Content */}
          <div
            className="relative z-10 w-full max-w-[420px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute -top-10 right-0 text-gray-400 hover:text-white text-sm flex items-center gap-1 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              閉じる
            </button>

            {/* Card with flip animation */}
            <div
              className="relative w-full cursor-pointer"
              style={{ perspective: "1000px" }}
              onClick={() => setFlipped(!flipped)}
            >
              <div
                className="relative w-full transition-transform duration-700"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* ===== Front Side ===== */}
                <div
                  className="w-full rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    backfaceVisibility: "hidden",
                    aspectRatio: "91/55",
                  }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-[#1e1e2e] to-[#2d2d3f] relative p-6 flex flex-col justify-between">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, ${props.accent}, #c084fc, #60a5fa)` }} />

                    {/* Top: Logo mark + Company */}
                    <div className="flex items-start justify-between">
                      <div>
                        {props.company && (
                          <p className="text-[10px] text-gray-400 tracking-widest uppercase mb-0.5">
                            {props.company}
                          </p>
                        )}
                        <p className="text-[10px]" style={{ color: props.accent }}>
                          {props.tagline || props.jobTitle}
                        </p>
                      </div>
                      {props.avatarUrl ? (
                        <img
                          src={props.avatarUrl}
                          alt=""
                          className="w-12 h-12 rounded-lg object-cover border border-white/10"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                          <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Center: Name */}
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-wide">
                        {props.displayName}
                      </h2>
                    </div>

                    {/* Bottom: Contact details */}
                    <div className="flex flex-col gap-1">
                      {props.email && (
                        <div className="flex items-center gap-2">
                          <svg className="w-3 h-3 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span className="text-[10px] text-gray-300">{props.email}</span>
                        </div>
                      )}
                      {props.phone && (
                        <div className="flex items-center gap-2">
                          <svg className="w-3 h-3 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span className="text-[10px] text-gray-300">{props.phone}</span>
                        </div>
                      )}
                      {props.website && (
                        <div className="flex items-center gap-2">
                          <svg className="w-3 h-3 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                          <span className="text-[10px] text-gray-300">{props.website}</span>
                        </div>
                      )}
                    </div>

                    {/* Bottom right: brand */}
                    <div className="absolute bottom-4 right-5 flex items-center gap-1 opacity-30">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="white">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                      </svg>
                      <span className="text-[8px] text-white">My Prairie Card</span>
                    </div>
                  </div>
                </div>

                {/* ===== Back Side ===== */}
                <div
                  className="absolute inset-0 w-full rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    aspectRatio: "91/55",
                  }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-[#2d2d3f] to-[#1e1e2e] relative flex flex-col items-center justify-center gap-4">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(to right, #60a5fa, #c084fc, ${props.accent})` }} />

                    {/* QR-like pattern (decorative) */}
                    <div className="w-24 h-24 rounded-xl bg-white p-2 flex items-center justify-center">
                      <div className="w-full h-full grid grid-cols-5 grid-rows-5 gap-[2px]">
                        {Array.from({ length: 25 }).map((_, i) => {
                          const corners = [0,1,2,5,10,4,3,9,14,20,21,22,15,16,17,23,24];
                          const isBlack = corners.includes(i) || [6,8,12,18].includes(i);
                          return (
                            <div
                              key={i}
                              className={`rounded-[1px] ${isBlack ? "bg-[#1e1e2e]" : "bg-gray-200"}`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-[10px] text-gray-400 mb-0.5">プロフィールURL</p>
                      <p className="text-[11px] font-mono" style={{ color: props.accent }}>{props.profileUrl}</p>
                    </div>

                    <p className="text-[9px] text-gray-600 absolute bottom-4">タップで表面に戻る</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Flip hint */}
            <p className="text-center text-gray-500 text-xs mt-3">
              {flipped ? "タップで表面を表示" : "タップで裏面を表示"}
            </p>

            {/* Action Buttons */}
            <div className="mt-5 space-y-3">
              <a
                href={`/api/profiles/${props.username}/vcard`}
                download
                className="w-full bg-white text-[#2b2b2b] rounded-xl py-3.5 px-5 flex items-center justify-center gap-3 font-medium text-sm hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                連絡先アプリに保存
              </a>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(props.profileUrl);
                }}
                className="w-full bg-[#3a3a3a] text-white rounded-xl py-3.5 px-5 flex items-center justify-center gap-3 font-medium text-sm hover:bg-[#444] transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                プロフィールURLをコピー
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
