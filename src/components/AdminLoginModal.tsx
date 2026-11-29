import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ShieldCheck, KeyRound, LogOut, Database, Sliders, Cloud, CheckCircle2 } from 'lucide-react';
import { useAppTheme } from '../theme/ThemeContext';
import { Language } from '../types';
import {
  isAdminAuthenticated,
  setAdminAuthenticated,
  verifyAdminPin,
  isFirebaseAdminVerified,
  AUTHORIZED_ADMIN_EMAIL,
} from '../services/adminAuth';
import { OPEN_ADMIN_INJECTOR_EVENT } from '../services/adminSlotInjectorStore';
import { auth } from '../lib/firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenSettings?: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  language,
  onOpenSettings,
}) => {
  const { theme, isDarkMode } = useAppTheme();
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [passkeyInput, setPasskeyInput] = useState<string>('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);

  useEffect(() => {
    const syncAuth = () => {
      setIsAdmin(isAdminAuthenticated());
    };
    syncAuth();
    window.addEventListener('sahebworld:admin-auth-change', syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('sahebworld:admin-auth-change', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setPasskeyInput('');
      setStatusNotice(null);
      setIsSigningIn(false);
      return;
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setStatusNotice(null);
    try {
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);
      const email = res.user?.email?.toLowerCase().trim();
      if (email === AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
        setAdminAuthenticated(true);
        setIsAdmin(true);
        setStatusNotice('✓ Google व्यवस्थापक साइन-इन सफल! (smongia76@gmail.com)');
      } else {
        setStatusNotice(`⚠️ ईमेल (${email}) अधिकृत व्यवस्थापक (${AUTHORIZED_ADMIN_EMAIL}) से भिन्न है।`);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusNotice(`साइन-इन सूचना: ${msg}`);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handlePasskeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyAdminPin(passkeyInput)) {
      setIsAdmin(true);
      setPasskeyInput('');
      setStatusNotice(
        language === 'pb'
          ? '✓ ਪ੍ਰਮਾਣੀਕਰਨ ਸਫਲ!'
          : language === 'en'
          ? '✓ Administrator verified!'
          : '✓ प्रमाणीकरण सफल!'
      );
      setTimeout(() => {
        setStatusNotice(null);
      }, 2500);
    } else {
      setStatusNotice(
        language === 'pb'
          ? '✗ ਅਯੋਗ ਪਾਸਕੀ।'
          : language === 'en'
          ? '✗ Invalid passkey.'
          : '✗ अमान्य गुप्त पासकी।'
      );
      setTimeout(() => setStatusNotice(null), 3500);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch {}
    setAdminAuthenticated(false);
    setIsAdmin(false);
    setStatusNotice(null);
    onClose();
  };

  const modalContent = (
    <div
      className="saheb-modal-backdrop saheb-modal-top animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: theme.cardBg,
          borderColor: theme.accentGold,
          color: theme.textPrimary,
        }}
        className="saheb-modal-dialog border-2 shadow-2xl"
      >
        <div
          style={{
            backgroundColor: theme.buttonPrimaryBg,
            color: theme.buttonPrimaryText,
            borderColor: theme.accentGold,
          }}
          className="px-4 py-3 border-b flex items-center justify-between gap-3 shrink-0"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <h2 className="font-serif font-black text-base sm:text-lg truncate">
              {language === 'pb'
                ? 'ਪ੍ਰਸ਼ਾਸਕ ਪ੍ਰਮਾਣੀਕਰਨ'
                : language === 'en'
                ? 'Administrator Access'
                : 'प्रशासक प्रमाणीकरण'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center hover:bg-black/15 transition cursor-pointer shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="saheb-modal-body space-y-4">
          {statusNotice && (
            <div
              className={`p-3 rounded-xl border text-xs font-bold text-center font-serif ${
                isDarkMode
                  ? 'bg-amber-950/60 border-amber-500/40 text-amber-200'
                  : 'bg-amber-50 border-amber-400 text-amber-950'
              }`}
            >
              {statusNotice}
            </div>
          )}

          {isAdmin ? (
            <div className="space-y-3">
              <div
                className={`p-3.5 rounded-2xl border text-xs font-serif leading-relaxed ${
                  isDarkMode
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-950'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>प्रशासक सत्र सक्रिय ({auth?.currentUser?.email || AUTHORIZED_ADMIN_EMAIL})</span>
                </div>
                <p className="opacity-90">
                  {isFirebaseAdminVerified()
                    ? '☁️ Firebase Cloud Live Sync व एडमिन अनुमतियां पूरी तरह सक्रिय हैं।'
                    : 'स्थानीय पिन सत्र सक्रिय है। क्लाउड लाइव सिंक के लिए नीचे Google से भी लिंक कर सकते हैं।'}
                </p>
              </div>

              {!isFirebaseAdminVerified() && (
                <button
                  type="button"
                  disabled={isSigningIn}
                  onClick={handleGoogleSignIn}
                  className="w-full min-h-[40px] py-2 px-3 rounded-xl border border-amber-600/40 bg-amber-600/10 hover:bg-amber-600/20 text-amber-900 dark:text-amber-200 text-xs font-bold font-serif transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Cloud className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{isSigningIn ? 'साइन-इन हो रहा है...' : 'Google क्लाउड एडमिन लिंक करें (smongia76@gmail.com)'}</span>
                </button>
              )}

              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSettings();
                  }}
                  style={{
                    backgroundColor: theme.stepActiveBg,
                    borderColor: theme.accentGold,
                    color: theme.sacredMaroon,
                  }}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-bold font-serif transition cursor-pointer flex items-center justify-center gap-2 hover:brightness-95"
                >
                  <Sliders className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'pb'
                      ? 'ਸੈਟਿੰਗਜ਼ ਮੀਡੀਆ ਸਟੂਡੀਓ ਖੋਲ੍ਹੋ'
                      : language === 'en'
                      ? 'Open Settings Media Studio'
                      : 'सेटिंग्स मीडिया स्टूडियो खोलें'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new CustomEvent(OPEN_ADMIN_INJECTOR_EVENT));
                }}
                style={{
                  backgroundColor: theme.bgSecondary,
                  borderColor: theme.cardBorder,
                  color: theme.textPrimary,
                }}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-bold font-serif transition cursor-pointer flex items-center justify-center gap-2 hover:brightness-95"
              >
                <Database className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  {language === 'pb'
                    ? 'ਡੇਟਾ ਲੇਅਰ ਇੰਜੈਕਟਰ ਖੋਲ੍ਹੋ'
                    : language === 'en'
                    ? 'Open Data Layer Injector'
                    : 'प्रशासक डेटा लेयर इंजेक्टर खोलें'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold font-serif transition cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'pb'
                    ? 'ਲੌਗ-ਆਉਟ ਕਰੋ'
                    : language === 'en'
                    ? 'Logout'
                    : 'लॉग-आउट करें'}
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              <button
                type="button"
                disabled={isSigningIn}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold font-serif transition cursor-pointer flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
              >
                <Cloud className="w-4 h-4 shrink-0" />
                <span>{isSigningIn ? 'साइन-इन हो रहा है...' : 'Google से व्यवस्थापक साइन-इन करें (smongia76@gmail.com)'}</span>
              </button>

              <div className="flex items-center gap-2 py-1">
                <div className="flex-1 h-px bg-amber-600/20" />
                <span className="text-[11px] font-serif text-amber-800 dark:text-amber-300 font-bold">
                  {language === 'pb' ? 'ਜਾਂ ਗੁਪਤ ਪਿੰਨ ਦਰਜ ਕਰੋ' : language === 'en' ? 'Or enter secret passkey' : 'या गुप्त पासकी / पिन दर्ज करें'}
                </span>
                <div className="flex-1 h-px bg-amber-600/20" />
              </div>

              <form onSubmit={handlePasskeySubmit} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-600 opacity-70 pointer-events-none" />
                  <input
                    type="password"
                    autoComplete="off"
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value)}
                    placeholder={
                      language === 'pb'
                        ? 'ਗੁਪਤ ਪਾਸਕੀ / ਪਿੰਨ'
                        : language === 'en'
                        ? 'Admin Passkey / PIN'
                        : 'गुप्त पासकी / प्रशासक पिन'
                    }
                    style={{
                      backgroundColor: theme.bgSecondary,
                      borderColor: theme.cardBorder,
                      color: theme.textPrimary,
                    }}
                    className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl border text-xs sm:text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    backgroundColor: theme.buttonPrimaryBg,
                    color: theme.buttonPrimaryText,
                  }}
                  className="min-h-[44px] py-2 px-4 rounded-xl text-xs sm:text-sm font-bold font-serif transition cursor-pointer shadow-xs whitespace-nowrap"
                >
                  {language === 'pb'
                    ? 'ਪ੍ਰਮਾਣਿਤ'
                    : language === 'en'
                    ? 'Verify'
                    : 'सत्यापित करें'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modalContent, document.body);
  }
  return modalContent;
};
