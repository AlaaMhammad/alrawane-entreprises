import { ArrowRight, Wifi, Camera, Mic, LogOut, Trash2, X, Shield, Monitor, Smartphone, Bell, HelpCircle, Settings, FileText, Scale, Edit, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface UserProfileProps {
  onBack: () => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onNavigateToPrivacy: () => void;
  onNavigateToHelp: () => void;
  onNavigateToTerms: () => void;
  onNavigateToEdit: () => void;
}

export function UserProfile({ onBack, onLogout, onDeleteAccount, onNavigateToPrivacy, onNavigateToHelp, onNavigateToTerms, onNavigateToEdit }: UserProfileProps) {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  return (
    <div className="min-h-screen px-6 pt-8 pb-32 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center hover:shadow-medium transition-all"
        >
          <ArrowRight className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
        </button>
        <h1 className="text-[#1E293B] text-3xl font-extrabold">الحساب الشخصي</h1>
      </div>

      {/* User Info Card */}
      <div className="bg-gradient-to-br from-[#F8F9FA] to-white rounded-3xl p-8 shadow-strong mb-4 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-28 h-28 rounded-full overflow-hidden shadow-2xl border-[6px] border-white mb-4">
            <img 
              src="https://images.unsplash.com/photo-1647748530961-4f3a5d47160b?w=400&h=400&fit=crop" 
              alt="User" 
              className="w-full h-full object-cover" 
              style={{ imageRendering: 'high-quality' }}
            />
          </div>
          <div>
            <p className="text-[#64748B] mb-1">مساء الخير</p>
            <h2 className="text-[#1E293B] text-2xl font-extrabold mb-1 leading-tight">أحمد محمد السالم</h2>
            <p className="text-[#64748B] text-sm mb-3">demo@alrawaneentreprises.shop</p>
            <div className="inline-flex items-center gap-2 bg-white shadow-soft px-4 py-2 rounded-full border border-[#E2E8F0]">
              <Shield className="w-4 h-4 text-[#60A5FA]" strokeWidth={2} />
              <span className="text-[#1E293B] text-sm font-bold">عضو موثق</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Button */}
      <button
        onClick={onNavigateToEdit}
        className="w-full bg-white rounded-2xl p-4 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all flex items-center justify-center mb-6"
      >
        <Edit className="w-5 h-5 text-[#C9DBBF] ml-2" strokeWidth={2} />
        <span className="text-[#1E293B] font-bold text-base">تعديل الحساب</span>
      </button>

      {/* Device Status */}
      <div className="mb-6">
        <h2 className="text-[#1E293B] text-xl font-bold mb-4">الأجهزة المتصلة</h2>
        
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center">
                  <Monitor className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[#1E293B] font-bold text-lg">جهاز الكمبيوتر</p>
                  <p className="text-[#64748B] text-sm">Windows 11 • آخر استخدام منذ ساعتين</p>
                </div>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#C9DBBF]" />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[#1E293B] font-bold text-lg">آيباد برو</p>
                  <p className="text-[#64748B] text-sm">iOS 17 • نشط الآن</p>
                </div>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#C9DBBF] animate-pulse-soft" />
            </div>
          </div>
        </div>
      </div>

      {/* Connection Quality */}
      <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0] mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Wifi className="w-6 h-6 text-[#C9DBBF]" strokeWidth={2} />
          <h3 className="text-[#1E293B] text-lg font-bold">جودة الاتصال</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-[#64748B] text-sm">سرعة الإنترنت</p>
              <p className="text-[#1E293B] font-bold">ممتازة</p>
            </div>
            <div className="w-full h-3 bg-[#F1F5F9] rounded-full overflow-hidden">
              <div className="w-[90%] h-full bg-[#C9DBBF] rounded-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <p className="text-[#64748B] text-sm">جودة الفيديو</p>
              <p className="text-[#1E293B] font-bold">عالية الدقة</p>
            </div>
            <div className="w-full h-3 bg-[#F1F5F9] rounded-full overflow-hidden">
              <div className="w-[85%] h-full bg-[#60A5FA] rounded-full" />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <p className="text-[#64748B] text-sm">جودة الصوت</p>
              <p className="text-[#1E293B] font-bold">نقية جداً</p>
            </div>
            <div className="w-full h-3 bg-[#F1F5F9] rounded-full overflow-hidden">
              <div className="w-[95%] h-full bg-[#FBBF24] rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Last Support Session */}
      <div className="bg-[#C9DBBF]/20 rounded-3xl p-6 border border-[#C9DBBF]/30 mb-6">
        <p className="text-[#64748B] text-sm font-medium uppercase tracking-wider mb-3">آخر جلسة دعم</p>
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-[#1E293B] text-xl font-extrabold mb-1">تحديث نظام اتابلت</p>
            <p className="text-[#64748B] text-base">أمس في 10:00 صباحاً</p>
          </div>
          <div className="px-4 py-2 bg-[#C9DBBF] text-[#1E293B] rounded-full text-sm font-bold">
            تم حلها
          </div>
        </div>
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1715866558475-d2543c67a840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzاW9uYWwlMjB0ZWNoJTIwc3VwcG9ydCUyMHNwZWNpYWxpc3QlMjBoZWFkc2V0fGVufDF8fHx8MTc3MjM5NjU0NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Technician"
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <p className="text-[#1E293B] font-bold">سارة أحمد المطيري</p>
            <p className="text-[#64748B] text-sm">مختصة دعم تقني</p>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="space-y-3">
        <button 
          onClick={onNavigateToHelp}
          className="w-full bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div className="text-right">
              <p className="text-[#1E293B] font-bold text-lg">المساعدة والدعم</p>
              <p className="text-[#64748B] text-sm">احصل على المساعدة في أي وقت</p>
            </div>
          </div>
          <div className="text-[#64748B]">←</div>
        </button>

        <button 
          onClick={onNavigateToPrivacy}
          className="w-full bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#60A5FA]" strokeWidth={2} />
            </div>
            <div className="text-right">
              <p className="text-[#1E293B] font-bold text-lg">سياسة الخصوصية</p>
              <p className="text-[#64748B] text-sm">حماية بياناتك الشخصية</p>
            </div>
          </div>
          <div className="text-[#64748B]">←</div>
        </button>

        <button 
          onClick={onNavigateToTerms}
          className="w-full bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center">
              <Scale className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div className="text-right">
              <p className="text-[#1E293B] font-bold text-lg">الشروط والأحكام</p>
              <p className="text-[#64748B] text-sm">اتفاقية الاستخدام</p>
            </div>
          </div>
          <div className="text-[#64748B]">←</div>
        </button>
      </div>

      {/* Account Info */}
      <div className="mt-8 pt-6 border-t border-[#E2E8F0] mb-6">
        <p className="text-center text-[#64748B] text-sm">
          عضو منذ يناير 2024
        </p>
        <p className="text-center text-[#64748B] text-sm mt-1 font-bold">
          ALRAWANE ENTREPRISES • الإصدار 1.0.0
        </p>
      </div>

      {/* Logout Button */}
      <button
        onClick={() => setShowLogoutModal(true)}
        className="w-full bg-[#60A5FA] text-white rounded-2xl p-5 shadow-soft hover:shadow-medium transition-all flex items-center justify-center mb-3"
      >
        <LogOut className="w-6 h-6 ml-2" strokeWidth={2} />
        <p className="text-lg font-bold">تسجيل الخروج</p>
      </button>

      {/* Delete Account Button */}
      <button
        onClick={() => setShowDeleteModal(true)}
        className="w-full bg-[#EF4444]/10 text-[#EF4444] rounded-2xl p-5 shadow-soft hover:bg-[#EF4444] hover:text-white transition-all flex items-center justify-center mb-6"
      >
        <Trash2 className="w-6 h-6 ml-2" strokeWidth={2} />
        <p className="text-lg font-bold">حذف الحساب</p>
      </button>

      {/* Delete Account Confirmation */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-white to-[#F8F9FA] rounded-3xl p-8 shadow-strong w-full max-w-md border border-[#E2E8F0] relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#EF4444]/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#EF4444]/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#EF4444]/10 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-[#EF4444]" strokeWidth={2.5} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-[#1E293B] text-2xl font-extrabold text-center mb-3">تأكيد حذف الحساب</h3>
              
              {/* Message */}
              <p className="text-[#64748B] text-center mb-8 leading-relaxed">
                هل أنت متأكد من حذف حسابك نهائياً؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
              </p>

              {/* Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={onDeleteAccount}
                  className="w-full bg-[#EF4444] text-white rounded-2xl py-4 font-bold hover:bg-[#DC2626] transition-all shadow-soft hover:shadow-medium flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-5 h-5" strokeWidth={2.5} />
                  <span>نعم، احذف حسابي</span>
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="w-full bg-[#60A5FA]/10 text-[#1E40AF] rounded-2xl py-4 font-bold hover:bg-[#60A5FA]/20 transition-all"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-soft w-96">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#1E293B] text-xl font-bold">تأكيد الخروج</h3>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="w-6 h-6 text-[#1E293B] hover:text-[#FBBF24] transition-all"
              >
                <X className="w-full h-full" />
              </button>
            </div>
            <p className="text-[#64748B] text-sm mb-6">
              هل أنت متأد من أنك تريد تسجيل الخروج؟
            </p>
            <div className="flex items-center justify-end gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="w-24 h-10 bg-[#FBBF24]/20 text-[#FBBF24] rounded-2xl hover:bg-[#FBBF24] hover:text-white transition-all"
              >
                إلغاء
              </button>
              <button
                onClick={onLogout}
                className="w-24 h-10 bg-[#FBBF24] text-white rounded-2xl hover:bg-[#FBBF24]/80 transition-all"
              >
                تسجيل الخروج
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
