import { useState } from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';

interface ForgotPasswordProps {
  onNavigateToLogin: () => void;
}

export function ForgotPassword({ onNavigateToLogin }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md">
          {/* Success Message */}
          <div className="bg-white rounded-3xl p-8 shadow-strong border border-[#E2E8F0] text-center">
            <div className="w-24 h-24 bg-[#C9DBBF] rounded-3xl mx-auto mb-6 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-[#1E293B]" strokeWidth={2} />
            </div>
            
            <h2 className="text-[#1E293B] text-2xl font-extrabold mb-4">تم إرسال رابط إعادة تعيين كلمة المرور</h2>
            
            <p className="text-[#64748B] text-base mb-6">
              تحقق من بريدك الإلكتروني{' '}
              <span className="text-[#1E293B] font-bold">{email}</span>
              {' '}واتبع التعليمات لإعادة تعيين كلمة المرور.
            </p>

            <div className="bg-[#C9DBBF]/20 rounded-2xl p-5 mb-6 border border-[#C9DBBF]/30">
              <p className="text-[#64748B] text-sm">
                💡 لم تستلم البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها (Spam)
              </p>
            </div>

            <button
              onClick={onNavigateToLogin}
              className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl py-4 font-extrabold text-lg shadow-medium hover:shadow-strong hover:scale-[0.98] transition-all mb-4"
            >
              العودة لتسجيل الدخول
            </button>

            <button
              onClick={() => setIsSubmitted(false)}
              className="w-full bg-white text-[#60A5FA] rounded-2xl py-4 font-bold text-base border-2 border-[#60A5FA] hover:bg-[#60A5FA] hover:text-white transition-all"
            >
              إعادة إرسال الرابط
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onNavigateToLogin}
            className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center hover:shadow-medium transition-all"
          >
            <ArrowRight className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
          </button>
          <h1 className="text-[#1E293B] text-3xl font-extrabold">نسيت كلمة المرور؟</h1>
        </div>

        {/* Forgot Password Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-strong border border-[#E2E8F0]">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-[#C9DBBF]/20 rounded-3xl mx-auto mb-4 flex items-center justify-center">
              <Mail className="w-10 h-10 text-[#1E293B]" strokeWidth={2} />
            </div>
            <p className="text-[#64748B] text-base">
              أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
            </p>
          </div>

          {/* Email Field */}
          <div className="mb-6">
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl py-4 font-extrabold text-lg shadow-medium hover:shadow-strong hover:scale-[0.98] transition-all mb-4"
          >
            إرسال رابط إعادة التعيين
          </button>

          {/* Back to Login Link */}
          <div className="text-center">
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="text-[#60A5FA] text-base font-bold hover:text-[#1E293B] transition-all"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </form>

        {/* Help Message */}
        <div className="mt-6 bg-[#BFDBD7]/20 rounded-2xl p-5 border border-[#BFDBD7]/30">
          <p className="text-[#64748B] text-sm text-center">
            💡 إذا كنت تواجه مشكلة، تواصل مع{' '}
            <span className="text-[#60A5FA] font-bold cursor-pointer hover:text-[#1E293B] transition-all">
              فريق الدعم
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}