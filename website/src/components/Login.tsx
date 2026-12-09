import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';

interface LoginProps {
  onLogin: () => void;
  onNavigateToSignup: () => void;
  onNavigateToForgotPassword: () => void;
  onBackToLanding?: () => void;
}

export function Login({ onLogin, onNavigateToSignup, onNavigateToForgotPassword, onBackToLanding }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-8 relative">
      {/* Back to Landing Button */}
      {onBackToLanding && (
        <button
          onClick={onBackToLanding}
          className="absolute top-6 right-6 flex items-center gap-2 text-[#60A5FA] hover:text-[#3B82F6] transition-colors bg-white px-4 py-2 rounded-2xl shadow-soft hover:shadow-medium"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          <span className="font-bold">العودة للموقع</span>
        </button>
      )}

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-32 h-32 bg-white rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-strong p-4">
            <img src={logo} alt="ALRAWANE ENTREPRISES" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-[#1E293B] text-3xl font-extrabold mb-2">ALRAWANE ENTREPRISES</h1>
          <p className="text-[#64748B] text-lg">دعم تقني آمن ومتخصص</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-strong border border-[#E2E8F0]">
          <h2 className="text-[#1E293B] text-2xl font-extrabold mb-6 text-center">تسجيل الدخول</h2>

          {/* Email Field */}
          <div className="mb-5">
            <label className="block text-[#1E293B] text-base font-bold mb-2">البريد الإلكتروني</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#94A3B8]" strokeWidth={2} />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block text-[#1E293B] text-base font-bold mb-2">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#94A3B8]" strokeWidth={2} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B] transition-all"
              >
                {showPassword ? <EyeOff className="w-6 h-6" strokeWidth={2} /> : <Eye className="w-6 h-6" strokeWidth={2} />}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="text-left mb-6">
            <button
              type="button"
              onClick={onNavigateToForgotPassword}
              className="text-[#60A5FA] text-base font-bold hover:text-[#1E293B] transition-all"
            >
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl py-4 font-extrabold text-lg shadow-medium hover:shadow-strong hover:scale-[0.98] transition-all mb-4"
          >
            تسجيل الدخول
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#E2E8F0]" />
            <span className="text-[#94A3B8] text-sm">أو</span>
            <div className="flex-1 h-px bg-[#E2E8F0]" />
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-[#64748B] text-base">
              ليس لديك حساب؟{' '}
              <button
                type="button"
                onClick={onNavigateToSignup}
                className="text-[#60A5FA] font-bold hover:text-[#1E293B] transition-all"
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-[#94A3B8] text-sm">
            محمي بأعلى معايير الأمان والخصوصية
          </p>
        </div>
      </div>
    </div>
  );
}