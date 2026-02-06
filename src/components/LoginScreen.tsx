'use client';

import { useState } from 'react';
import { useCV } from '@/lib/CVContext';

export const LoginScreen: React.FC = () => {
  const { login, language, setLanguage, t } = useCV();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setError(false);
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div 
      className={`min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4 ${language === 'ar' ? 'rtl' : 'ltr'}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className={`bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md ${shake ? 'animate-shake' : ''}`}>
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="text-2xl font-bold text-gray-800">
            {language === 'ar' ? 'منشئ السيرة الذاتية' : 'CV Maker'}
          </h1>
          <p className="text-gray-500 mt-2">
            {language === 'ar' ? 'أدخل كلمة المرور للمتابعة' : 'Enter password to continue'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder={language === 'ar' ? 'كلمة المرور' : 'Password'}
              className={`w-full px-4 py-3 rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error ? 'border-red-500 bg-red-50' : 'border-gray-200'
              }`}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">
                {language === 'ar' ? 'كلمة المرور خاطئة' : 'Wrong password'}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
          >
            {language === 'ar' ? 'دخول' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="text-sm text-gray-500 hover:text-gray-700 transition"
          >
            {language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};
