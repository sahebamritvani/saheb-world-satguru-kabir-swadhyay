import React from 'react';
import { Download, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types';

interface PWAInstallButtonProps {
  language?: Language;
  className?: string;
  onFallbackOpenModal?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  language = 'hi',
  className = '',
  onFallbackOpenModal,
}) => {
  const { isInstallable, isIOS, isAndroid, install } = usePWAInstall();

  const label =
    language === 'pb'
      ? 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ (Install App)'
      : language === 'en'
      ? 'Install App'
      : 'ऐप इंस्टॉल करें (Install App)';

  const handleClick = async () => {
    if (onFallbackOpenModal) {
      onFallbackOpenModal();
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sahebworld:open-install-modal'));
    }

    if (isInstallable) {
      await install();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`min-h-[44px] px-3.5 py-2 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm font-serif font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
        className ||
        'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
      }`}
    >
      {isIOS && !isAndroid ? (
        <Smartphone className="w-4 h-4 shrink-0" />
      ) : (
        <Download className="w-4 h-4 shrink-0" />
      )}
      <span>{label}</span>
    </button>
  );
};
