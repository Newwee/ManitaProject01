import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Sparkles, Layers, Wand2, QrCode, Check, Gift } from 'lucide-react';

export const WELCOME_STORAGE_KEY = 'manita_welcome_dismissed_v1';

export default function WelcomeModal({ isOpen, onClose }) {
  const [dontShowAgain, setDontShowAgain] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem(WELCOME_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    try {
      setDontShowAgain(localStorage.getItem(WELCOME_STORAGE_KEY) === 'true');
    } catch {}
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleConfirmClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const originalStyle = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen]);

  const handleConfirmClose = () => {
    try {
      if (dontShowAgain) {
        localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
      } else {
        localStorage.removeItem(WELCOME_STORAGE_KEY);
      }
    } catch {}
    onClose();
  };

  if (!isOpen || typeof document === 'undefined') return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={handleConfirmClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#16151f] text-stone-900 dark:text-stone-100 rounded-3xl shadow-2xl border border-stone-200/80 dark:border-stone-800 relative my-auto max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleConfirmClose}
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full text-stone-400 hover:text-stone-800 dark:hover:text-white bg-white/80 dark:bg-stone-800/80 hover:bg-stone-100 dark:hover:bg-stone-700 backdrop-blur-sm shadow-xs transition active:scale-95 border border-stone-200/60 dark:border-stone-700/60"
          aria-label="Close welcome modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-5 sm:p-7 space-y-5">
          <div className="text-center space-y-2 pt-1">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-3xl shadow-xl ring-4 ring-rose-100 dark:ring-rose-950/60 bg-gradient-to-tr from-rose-50 to-amber-50 p-2 flex items-center justify-center">
              <img
                src="/assets/ManitaLogo.png"
                alt="MANITA Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ยินดีต้อนรับสู่ MANITA Studio</span>
            </div>
            <h2
              id="welcome-modal-title"
              className="font-theme-display text-xl sm:text-2xl font-black text-stone-900 dark:text-white tracking-tight"
            >
              สร้างของขวัญดิจิทัลสุดพิเศษ ให้คนสำคัญในไม่กี่นาที
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-lg mx-auto leading-relaxed">
              <strong>MANITA</strong> คือเว็บไซต์สำหรับสร้างการ์ดและของขวัญดิจิทัลแบบ Interactive
              ที่จะพาคนพิเศษของคุณร่วมเปิดซองจดหมาย ใส่รหัสผ่าน เล่นเกม ถ่ายรูป ฟังเพลง หรือชมฉาก 3 มิติสวยๆ
              ผ่านลิงก์และ QR Code บนเบราว์เซอร์ได้ทันทีโดยไม่ต้องโหลดแอป
            </p>
          </div>

          <div className="bg-stone-50 dark:bg-stone-800/50 rounded-2xl p-4 border border-stone-200/70 dark:border-stone-700/70 space-y-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-stone-800 dark:text-stone-100 flex items-center gap-2">
              <Gift className="w-4 h-4 text-rose-500" />
              <span>เว็บไซต์นี้ทำอะไรได้บ้าง?</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-white dark:bg-stone-900/70 border border-stone-200/60 dark:border-stone-700/60 flex items-start gap-2.5">
                <span className="text-lg shrink-0">💌</span>
                <div>
                  <div className="font-bold text-stone-800 dark:text-stone-100">แชท + การ์ดขูด / กล้องถ่ายรูป</div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-snug">
                    ปรับลายซองจดหมาย กระดุมเปิดซอง รหัสผ่าน 6 หลัก ห้องแชท มินิควิซ การ์ดขูด กล้องโพลารอยด์ 17 สไตล์ และคูปองสิทธิพิเศษ
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-stone-900/70 border border-stone-200/60 dark:border-stone-700/60 flex items-start gap-2.5">
                <span className="text-lg shrink-0">🎄</span>
                <div>
                  <div className="font-bold text-stone-800 dark:text-stone-100">ต้นคริสต์มาส 3D &amp; ASCII 3D</div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-snug">
                    ฉาก 3 มิติหมุนดูได้รอบด้าน แตะกล่องของขวัญเปิดดูรูปความทรงจำและคำอวยพร พร้อมระบบล็อกวันเปิดได้
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-stone-900/70 border border-stone-200/60 dark:border-stone-700/60 flex items-start gap-2.5">
                <span className="text-lg shrink-0">🏹</span>
                <div>
                  <div className="font-bold text-stone-800 dark:text-stone-100">ยิงธนูวันเกิด &amp; ซานต้า 3D</div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-snug">
                    เกมยิงธนูระเบิดประกายไฟเปิดเค้กวันเกิด หรือซานต้า 3D ขี่เลื่อนปรับเปิด-ปิดลูกเล่นในฉากได้อิสระ
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-stone-900/70 border border-stone-200/60 dark:border-stone-700/60 flex items-start gap-2.5">
                <span className="text-lg shrink-0">📼</span>
                <div>
                  <div className="font-bold text-stone-800 dark:text-stone-100">ตกแต่งอิสระ &amp; เพลงประกอบ</div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-snug">
                    แปะสติกเกอร์ลากย่อ-ขยาย-หมุนบนจอ เลือกลายตลับเทปใส่เพลง และเลือกเพลงประกอบได้ตามใจ
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-rose-50/70 dark:bg-rose-950/20 rounded-2xl p-4 border border-rose-200/70 dark:border-rose-900/40 space-y-3">
            <h3 className="text-xs sm:text-sm font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-rose-500" />
              <span>วิธีใช้งานง่ายๆ ใน 3 ขั้นตอน</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/70 border border-rose-200/60 dark:border-rose-900/40">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-600 dark:text-rose-400 mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>1. เลือก Preset</span>
                </div>
                <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-snug">
                  เลือกรูปแบบของขวัญ 6 สไตล์ในหน้าแก้ไข แล้วเมนูจะปรับตามแบบที่เลือกอัตโนมัติ
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/70 border border-rose-200/60 dark:border-rose-900/40">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-600 dark:text-rose-400 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>2. ตกแต่ง &amp; ใส่รูป</span>
                </div>
                <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-snug">
                  แก้ข้อความ อัปโหลดรูป เลือกเพลง พร้อมดูหน้าตัวอย่างมือถือสดด้านขวา (ลากสติกเกอร์บนจอได้เลย)
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/70 border border-rose-200/60 dark:border-rose-900/40">
                <div className="flex items-center gap-1.5 font-extrabold text-rose-600 dark:text-rose-400 mb-1">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>3. รับลิงก์ &amp; QR</span>
                </div>
                <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-snug">
                  กดปุ่ม <strong>"เสร็จสิ้น (QR Code)"</strong> เพื่อสร้างลิงก์สั้นและ QR Code ส่งต่อให้คนพิเศษเปิดดูได้เลย
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 cursor-pointer select-none group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="w-5 h-5 rounded-md border-2 border-stone-300 dark:border-stone-600 peer-checked:bg-rose-500 peer-checked:border-rose-500 transition flex items-center justify-center bg-white dark:bg-stone-800">
                  {dontShowAgain && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
                </div>
              </div>
              <span className="text-xs font-semibold text-stone-600 dark:text-stone-300 group-hover:text-stone-900 dark:group-hover:text-white transition">
                ไม่ต้องแสดงหน้านี้อีกในครั้งถัดไป
              </span>
            </label>

            <button
              type="button"
              onClick={handleConfirmClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-rose-500/25 active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>เริ่มสร้างของขวัญเลย!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
