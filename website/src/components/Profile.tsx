import { User } from '../App';
import { LogOut, Settings, HelpCircle, Shield, FileText, Trash2 } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ 
  user, 
  onLogout, 
  onDeleteAccount,
  onAccountInfo,
  onHelp,
  onPrivacy,
  onTerms
}: ProfileProps) {

  const handleDeleteAccount = () => {
    const confirmed = window.confirm(
      'هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وطلباتك بشكل نهائي.'
    );
    if (confirmed) {
      onDeleteAccount();
    }
  };

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Hero Banner */}
      <div className="relative h-[280px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1758193017781-e3aee6c3e359?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc3MjI5ODIwMXww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Profile"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Label Overlay */}
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-8">
          <label className="text-white/60 text-xs tracking-wider block">
            الملف الشخصي
          </label>
        </div>
      </div>

      {/* Profile Card - Overlapping Banner */}
      <div className="px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-black/5">
          <div className="flex items-center gap-6">
            {/* Profile Picture */}
            <div className="relative flex-shrink-0">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div className="absolute -bottom-2 -right-2 w-9 h-9 bg-[#C9A860] rounded-full flex items-center justify-center border-3 border-white shadow-md">
                <span className="text-white text-base">✓</span>
              </div>
            </div>
            
            {/* User Details */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-1">{user.name}</h1>
              <p className="text-[#666666] text-sm font-light mb-3" dir="ltr">{user.email}</p>
              <div className="inline-flex items-center gap-2 bg-[#C9A860]/10 px-4 py-2 rounded-full">
                <span className="text-[#C9A860] text-lg">★</span>
                <span className="text-[#C9A860] text-xs tracking-wide">عميل مميز</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Stats */}
      <div className="px-8 py-8">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#F2F2F2] rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-[#1A1A1A] mb-2">12</p>
            <p className="text-xs text-[#666666] tracking-wide">حجز كامل</p>
          </div>
          <div className="bg-[#F2F2F2] rounded-2xl p-6 text-center">
            <p className="text-3xl font-bold text-[#1A1A1A] mb-2">3</p>
            <p className="text-xs text-[#666666] tracking-wide">قيد التنفيذ</p>
          </div>
        </div>
      </div>

      {/* Account Information Card */}
      <div className="px-8 py-8">
        <p className="text-[#666666] text-xs tracking-wider mb-6">معلومات الحساب</p>
        
        <div className="bg-[#F2F2F2] rounded-3xl p-8 space-y-6">
          <div>
            <p className="text-[#999999] text-xs tracking-wide mb-2">الاسم الكامل</p>
            <p className="text-[#1A1A1A] text-xl font-medium">{user.name}</p>
          </div>
          
          <div className="h-px bg-black/5"></div>
          
          <div>
            <p className="text-[#999999] text-xs tracking-wide mb-2">البريد الإلكتروني</p>
            <p className="text-[#1A1A1A] text-lg font-light" dir="ltr">{user.email}</p>
          </div>
          
          <div className="h-px bg-black/5"></div>
          
          <div>
            <p className="text-[#999999] text-xs tracking-wide mb-2">رقم الجوال</p>
            <p className="text-[#1A1A1A] text-lg font-light" dir="ltr">+966 50 123 4567</p>
          </div>
          
          <div className="h-px bg-black/5"></div>
          
          <div>
            <p className="text-[#999999] text-xs tracking-wide mb-2">عضو منذ</p>
            <p className="text-[#1A1A1A] text-lg font-light">يناير 2024</p>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="px-8 pb-8">
        <p className="text-[#666666] text-xs tracking-wider mb-6">الإعدادات</p>
        
        <div className="space-y-3">
          {/* Account Settings */}
          <button
            onClick={onAccountInfo}
            className="w-full bg-[#F2F2F2] hover:bg-[#E8E8E8] rounded-2xl p-6 flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
              </div>
              <div className="text-right">
                <p className="text-[#1A1A1A] font-medium">إعدادات الحساب</p>
                <p className="text-[#999999] text-sm font-light">تعديل المعلومات الشخصية</p>
              </div>
            </div>
            <div className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors">
              ←
            </div>
          </button>

          {/* Help Center */}
          <button
            onClick={onHelp}
            className="w-full bg-[#F2F2F2] hover:bg-[#E8E8E8] rounded-2xl p-6 flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
              </div>
              <div className="text-right">
                <p className="text-[#1A1A1A] font-medium">مركز المساعدة</p>
                <p className="text-[#999999] text-sm font-light">الأسئلة الشائعة وا��دعم</p>
              </div>
            </div>
            <div className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors">
              ←
            </div>
          </button>

          {/* Privacy Policy */}
          <button
            onClick={onPrivacy}
            className="w-full bg-[#F2F2F2] hover:bg-[#E8E8E8] rounded-2xl p-6 flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
              </div>
              <div className="text-right">
                <p className="text-[#1A1A1A] font-medium">سياسة الخصوصية</p>
                <p className="text-[#999999] text-sm font-light">كيف نحمي بياناتك</p>
              </div>
            </div>
            <div className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors">
              ←
            </div>
          </button>

          {/* Terms of Service */}
          <button
            onClick={onTerms}
            className="w-full bg-[#F2F2F2] hover:bg-[#E8E8E8] rounded-2xl p-6 flex items-center justify-between transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#1A1A1A]" strokeWidth={1} />
              </div>
              <div className="text-right">
                <p className="text-[#1A1A1A] font-medium">شروط الاستخدام</p>
                <p className="text-[#999999] text-sm font-light">القواعد والأحكام</p>
              </div>
            </div>
            <div className="text-[#666666] group-hover:text-[#1A1A1A] transition-colors">
              ←
            </div>
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-8 pb-8">
        <button
          onClick={onLogout}
          className="w-full bg-[#1A1A1A] hover:bg-[#C9A860] text-white rounded-full py-5 font-medium transition-all flex items-center justify-center gap-3"
        >
          <LogOut className="w-5 h-5" strokeWidth={1.5} />
          <span>تسجيل الخروج</span>
        </button>
      </div>

      {/* Delete Account */}
      <div className="px-8 pb-8">
        <button
          onClick={handleDeleteAccount}
          className="w-full text-red-500 hover:text-red-600 py-4 text-sm font-light transition-colors flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" strokeWidth={1} />
          <span>حذف الحساب نهائياً</span>
        </button>
      </div>

      {/* App Version */}
      <div className="px-8 text-center">
        <p className="text-[#CCCCCC] text-xs">
          HAROUN SERVICES • الإصدار 1.0.0
        </p>
      </div>
    </div>
  );
}