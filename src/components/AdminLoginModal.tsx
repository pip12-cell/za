import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Lock, User, Key, X, ShieldAlert, ShieldCheck } from 'lucide-react';

export const AdminLoginModal: React.FC = () => {
  const { language, t, isAdminLoginOpen, setIsAdminLoginOpen, loginAdmin, setIsAdminPanelOpen } = useStore();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAdminLoginOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = loginAdmin(identifier, password);
    if (success) {
      setIsAdminLoginOpen(false);
      setIsAdminPanelOpen(true);
      setIdentifier('');
      setPassword('');
    } else {
      setError(t('loginError'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#E8E2D9] space-y-6 text-start animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setIsAdminLoginOpen(false)}
          className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors`}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto shadow-inner">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-black text-[#1E5128]">{t('loginTitle')}</h3>
          <p className="text-xs text-[#7A7063]">
            {t('loginSubtitle')}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#1E5128] mb-1">
              {t('loginUserLabel')}
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder=""
                className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2.5 px-9 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
              />
              <User className={`w-4 h-4 text-[#7A7063] absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1E5128] mb-1">
              {t('loginPassLabel')}
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#FAF7F2] border border-[#DDD5CA] rounded-xl py-2.5 px-9 text-xs text-[#2C332B] focus:outline-hidden focus:ring-2 focus:ring-[#2E7D32]"
              />
              <Key className={`w-4 h-4 text-[#7A7063] absolute top-3 ${language === 'ar' ? 'right-3' : 'left-3'}`} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1E5128] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-98"
          >
            {t('loginSubmit')}
          </button>
        </form>
      </div>
    </div>
  );
};
