import { useState } from 'react';
import { User, Mail, Lock, Phone, Eye, EyeOff, ArrowRight } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';

interface SignUpProps {
  onSignUp: () => void;
  onNavigateToLogin: () => void;
}

export function SignUp({ onSignUp, onNavigateToLogin }: SignUpProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }
    if (!acceptTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }
    onSignUp();
  };

  return (
    <div className="min-h-screen px-6 py-8 pb-32">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onNavigateToLogin}
            className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center hover:shadow-medium transition-all"
          >
            <ArrowRight className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
          </button>
          <h1 className="text-[#1E293B] text-3xl font-extrabold">إنشاء حساب جديد</h1>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-strong border border-[#E2E8F0]">
          {/* Full Name Field */}
          <div className="mb-5">
            <label className="block text-[#1E293B] text-base font-bold mb-2">الاسم الكامل</label>
            <div className="relative">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="أدخل اسمك الكامل"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#94A3B8]" strokeWidth={2} />
            </div>
          </div>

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

          {/* Phone Field */}
          <div className="mb-5">
            <label className="block text-[#1E293B] text-base font-bold mb-2">رقم الهاتف</label>
            <div className="relative">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XXXXXXXX"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#94A3B8]" strokeWidth={2} />
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-5">
            <label className="block text-[#1E293B] text-base font-bold mb-2">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
                minLength={8}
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
            <p className="text-[#94A3B8] text-sm mt-2">يجب أن تحتوي على 8 أحرف على الأقل</p>
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <label className="block text-[#1E293B] text-base font-bold mb-2">تأكيد كلمة المرور</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl px-5 py-4 pr-14 text-[#1E293B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#C9DBBF] transition-all"
                required
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#94A3B8]" strokeWidth={2} />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B] transition-all"
              >
                {showConfirmPassword ? <EyeOff className="w-6 h-6" strokeWidth={2} /> : <Eye className="w-6 h-6" strokeWidth={2} />}
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="mb-6 flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[#E2E8F0] text-[#C9DBBF] focus:ring-[#C9DBBF]"
              required
            />
            <label htmlFor="terms" className="text-[#64748B] text-base">
              أوافق على{' '}
              <span className="text-[#60A5FA] font-bold hover:text-[#1E293B] cursor-pointer transition-all">
                الشروط والأحكام
              </span>
              {' '}و{' '}
              <span className="text-[#60A5FA] font-bold hover:text-[#1E293B] cursor-pointer transition-all">
                سياسة الخصوصية
              </span>
            </label>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl py-4 font-extrabold text-lg shadow-medium hover:shadow-strong hover:scale-[0.98] transition-all mb-4"
          >
            إنشاء الحساب
          </button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-[#64748B] text-base">
              لديك حساب بالفعل؟{' '}
              <button
                type="button"
                onClick={onNavigateToLogin}
                className="text-[#60A5FA] font-bold hover:text-[#1E293B] transition-all"
              >
                تسجيل الدخول
              </button>
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-[#94A3B8] text-sm">
            جميع بياناتك محمية ومشفرة
          </p>
        </div>
      </div>
    </div>
  );
}