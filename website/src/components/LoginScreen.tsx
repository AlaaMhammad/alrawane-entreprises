import { useState } from 'react';
import { User } from '../App';
import { Eye, EyeOff } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@haroun.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'علي مهدي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1634482273093-f3f1abe5a8ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXVkaSUyMGFyYWJpYW4lMjBtYW4lMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGJ1c2luZXNzfGVufDF8fHx8MTc3MjI5ODc2NXww&ixlib=rb-4.1.0&q=80&w=1080'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      <div className="max-w-[440px] w-full mx-auto">
        {/* Hero Section with Image */}
        <div className="relative h-[320px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1668089677938-b52086753f77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBpbnRlcmlvciUyMGRlc2lnbiUyMG1pbmltYWx8ZW58MXx8fHwxNzcyMjk3NzM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="HAROUN SERVICES"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 px-8 pb-12">
            <h1 className="text-6xl font-bold text-white mb-3">مرحباً</h1>
            <p className="text-white/80 text-lg font-light">سجل دخولك للمتابعة</p>
          </div>
        </div>

        {/* Login Form */}
        <div className="px-8 py-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-3xl p-6">
                <p className="text-red-600 text-sm font-light">{error}</p>
              </div>
            )}

            {/* Email Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                dir="ltr"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="text-[#666666] text-xs tracking-wider block mb-4">
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-0 py-6 text-xl font-light text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#1A1A1A] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" strokeWidth={1} />
                  ) : (
                    <Eye className="w-5 h-5" strokeWidth={1} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-6 h-6 rounded-lg border-2 border-[#F2F2F2] checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all appearance-none cursor-pointer"
                  />
                  {rememberMe && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-3 h-3 bg-white rounded-sm"></div>
                    </div>
                  )}
                </div>
                <span className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors">
                  تذكرني
                </span>
              </label>

              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#666666] hover:text-[#1A1A1A] transition-colors"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#1A1A1A] text-white rounded-full py-6 font-medium hover:bg-[#C9A860] transition-all mt-8"
            >
              تسجيل الدخول
            </button>

            {/* Sign Up Link */}
            <div className="text-center pt-6">
              <p className="text-[#666666]">
                ليس لديك حساب؟{' '}
                <button
                  type="button"
                  onClick={onSignUp}
                  className="text-[#1A1A1A] font-medium hover:text-[#C9A860] transition-colors"
                >
                  إنشاء حساب جديد
                </button>
              </p>
            </div>
          </form>

          {/* Footer Links */}
          <div className="mt-16 pt-8 border-t border-black/5">
            <div className="flex items-center justify-center gap-8 text-sm text-[#999999]">
              <button
                onClick={onPrivacy}
                className="hover:text-[#1A1A1A] transition-colors"
              >
                سياسة الخصوصية
              </button>
              <div className="w-1 h-1 bg-[#CCCCCC] rounded-full"></div>
              <button
                onClick={onTerms}
                className="hover:text-[#1A1A1A] transition-colors"
              >
                شروط الاستخدام
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}