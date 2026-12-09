import { ArrowRight, Camera, Save, User, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface EditProfileProps {
  onBack: () => void;
  onSave: (data: ProfileData) => void;
}

interface ProfileData {
  name: string;
  email: string;
  phone: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export function EditProfile({ onBack, onSave }: EditProfileProps) {
  const [formData, setFormData] = useState<ProfileData>({
    name: 'أحمد محمد السالم',
    email: 'demo@alrawaneentreprises.shop',
    phone: '+966 50 123 4567',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileImage, setProfileImage] = useState('https://images.unsplash.com/photo-1647748530961-4f3a5d47160b?w=400&h=400&fit=crop');

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // التحقق من تطابق كلمة المرور الجديدة
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert('كلمة المرور الجديدة غير متطابقة');
      return;
    }

    onSave(formData);
    alert('تم حفظ التغييرات بنجاح');
    onBack();
  };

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
        <h1 className="text-[#1E293B] text-3xl font-extrabold">تعديل الحساب</h1>
      </div>

      {/* Profile Image */}
      <div className="bg-white rounded-3xl p-8 shadow-soft border border-[#E2E8F0] mb-6">
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-medium border-4 border-[#C9DBBF]/30">
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-[#C9DBBF] rounded-xl flex items-center justify-center shadow-medium hover:bg-[#C9DBBF]/80 transition-all">
              <Camera className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </button>
          </div>
          <p className="text-[#64748B] text-sm text-center">اضغط على الكاميرا لتغيير الصورة</p>
        </div>
      </div>

      {/* Personal Information */}
      <div className="mb-6">
        <h2 className="text-[#1E293B] text-xl font-bold mb-4">المعلومات الشخصية</h2>
        
        <div className="space-y-4">
          {/* Name */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">الاسم الكامل</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#C9DBBF] transition-all"
              placeholder="أدخل اسمك الكامل"
            />
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">البريد الإلكتروني</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#60A5FA] transition-all"
              placeholder="example@email.com"
            />
          </div>

          {/* Phone */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">رقم الهاتف</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#BFDBD7] transition-all"
              placeholder="+966 50 123 4567"
            />
          </div>
        </div>
      </div>

      {/* Change Password Section */}
      <div className="mb-6">
        <h2 className="text-[#1E293B] text-xl font-bold mb-4">تغيير كلمة المرور</h2>
        
        <div className="bg-[#FBBF24]/10 rounded-2xl p-4 mb-4 border border-[#FBBF24]/30">
          <p className="text-[#64748B] text-sm leading-relaxed">
            💡 اترك حقول كلمة المرور فارغة إذا كنت لا تريد تغييرها
          </p>
        </div>

        <div className="space-y-4">
          {/* Current Password */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">كلمة المرور الحالية</span>
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? 'text' : 'password'}
                value={formData.currentPassword}
                onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#C9DBBF] transition-all pl-12"
                placeholder="أدخل كلمة المرور الحالية"
              />
              <button
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] transition-all"
              >
                {showCurrentPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">كلمة المرور الجديدة</span>
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={formData.newPassword}
                onChange={(e) => handleInputChange('newPassword', e.target.value)}
                className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#60A5FA] transition-all pl-12"
                placeholder="أدخل كلمة المرور الجديدة"
              />
              <button
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] transition-all"
              >
                {showNewPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0]">
            <label className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
              </div>
              <span className="text-[#64748B] text-sm font-bold">تأكيد كلمة المرور</span>
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                className="w-full px-4 py-3 bg-[#F1F5F9] rounded-xl text-[#1E293B] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#BFDBD7] transition-all pl-12"
                placeholder="أعد إدخال كلمة المرور الجديدة"
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1E293B] transition-all"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" strokeWidth={2} />
                ) : (
                  <Eye className="w-5 h-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Password Requirements */}
      <div className="bg-[#C9DBBF]/20 rounded-2xl p-5 border border-[#C9DBBF]/30 mb-6">
        <h3 className="text-[#1E293B] text-sm font-bold mb-3">متطلبات كلمة المرور:</h3>
        <ul className="space-y-2 text-[#64748B] text-sm">
          <li className="flex items-start gap-2">
            <span className="text-[#C9DBBF] mt-0.5">✓</span>
            <span>8 أحرف على الأقل</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C9DBBF] mt-0.5">✓</span>
            <span>تحتوي على أحرف كبيرة وصغيرة</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C9DBBF] mt-0.5">✓</span>
            <span>تحتوي على أرقام</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C9DBBF] mt-0.5">✓</span>
            <span>تحتوي على رموز خاصة (@#$%...)</span>
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleSave}
          className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl p-5 shadow-soft hover:shadow-medium transition-all flex items-center justify-center"
        >
          <Save className="w-6 h-6 ml-2" strokeWidth={2} />
          <span className="text-lg font-bold">حفظ التغييرات</span>
        </button>

        <button
          onClick={onBack}
          className="w-full bg-white text-[#64748B] rounded-2xl p-5 shadow-soft hover:shadow-medium transition-all flex items-center justify-center border border-[#E2E8F0]"
        >
          <span className="text-lg font-bold">إلغاء</span>
        </button>
      </div>
    </div>
  );
}