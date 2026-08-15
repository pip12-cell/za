import React from 'react';
import { useStore } from '../context/StoreContext';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  customLogoUrl?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = false,
  customLogoUrl,
}) => {
  const { language, t } = useStore();

  const sizeMap = {
    sm: { height: 'h-8', text: 'text-lg', iconSize: 28 },
    md: { height: 'h-11', text: 'text-2xl', iconSize: 38 },
    lg: { height: 'h-16', text: 'text-3xl', iconSize: 52 },
    xl: { height: 'h-24', text: 'text-4xl', iconSize: 76 },
  };

  if (customLogoUrl) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <img
          src={customLogoUrl}
          alt="Sun Beauty Logo"
          className={`${sizeMap[size].height} object-contain`}
        />
        {showSubtitle && (
          <div className="flex flex-col">
            <span className="font-black text-[#1E5128] text-sm tracking-wide">
              Sun Beauty
            </span>
            <span className="text-[10px] text-[#527958]">{t('brandSubtitle')}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* Stylized double tulip leaves / floral sprout from the logo */}
        <svg
          width={sizeMap[size].iconSize}
          height={sizeMap[size].iconSize}
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 hover:scale-105"
        >
          {/* Background soft glow */}
          <circle cx="60" cy="60" r="50" fill="#EAF5E9" fillOpacity="0.6" />
          
          {/* Right taller tulip stem and bud */}
          <path
            d="M58 105C58 85 64 68 70 52"
            stroke="#2E7D32"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Right tulip head with three pointed petals */}
          <path
            d="M70 52 C60 48 54 36 60 22 C64 12 70 12 70 12 C70 12 76 12 80 22 C86 36 80 48 70 52 Z"
            fill="#348A30"
          />
          <path
            d="M60 22 C64 16 70 12 70 12 C70 12 76 16 80 22 C74 24 66 24 60 22 Z"
            fill="#45A834"
          />
          <path
            d="M56 25 C58 17 62 14 62 14 C62 14 64 20 63 26 Z"
            fill="#2E7D32"
          />

          {/* Left smaller tulip bud */}
          <path
            d="M58 98C52 82 44 68 40 56"
            stroke="#2E7D32"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M40 56 C32 52 28 40 33 30 C36 22 41 22 41 22 C41 22 46 22 49 30 C54 40 48 52 40 56 Z"
            fill="#43A047"
          />
          <path
            d="M33 30 C36 25 41 22 41 22 C41 22 46 25 49 30 C44 32 38 32 33 30 Z"
            fill="#5BB85F"
          />
          
          {/* Leaf on left */}
          <path
            d="M58 85 C46 80 35 68 34 54 C46 56 54 68 58 85 Z"
            fill="#2E7D32"
          />
          {/* Leaf on right */}
          <path
            d="M58 75 C68 70 78 60 80 46 C70 48 62 58 58 75 Z"
            fill="#388E3C"
          />
        </svg>
      </div>

      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1 font-bold tracking-tight">
          <span className={`${sizeMap[size].text} font-black text-[#2E7D32] tracking-tighter`}>
            sun
          </span>
          <span className={`${sizeMap[size].text} font-black text-[#1E5128] tracking-tighter`}>
            beauty
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[10px] text-[#4A7A4E] font-medium tracking-wide">
            {t('brandSubtitle')}
          </span>
        )}
      </div>
    </div>
  );
};
