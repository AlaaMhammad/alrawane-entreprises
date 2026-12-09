import { User } from '../App';
import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzYXVkaSUyMG1hbiUyMHBvcnRyYWl0JTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcyMjk1ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Header */}
      <div className="border-b border-black/5 sticky top-0 bg-white z-20">
        <div className="px-8 py-8">
          <button
            onClick={onBack}
            className="text-[#666666] text-sm mb-6 hover:text-[#1A1A1A] transition-colors"
          >
            ← العودة
          </button>
          
          <label className="text-[#666666] text-xs tracking-wider block mb-2">الحساب</label>
          <h1 className="text-5xl font-bold text-[#1A1A1A]">معلومات الحساب</h1>
        </div>
      </div>

      <div className="px-8 py-12 space-y-8 max-w-2xl">
        {/* Profile Picture Section */}
        <div>
          <label className="text-[#666666] text-xs tracking-wider block mb-6">الصورة الشخص��ة</label>
          
          <div className="flex items-center gap-8 mb-8">
            <div className="relative">
              <img 
                src={formData.photoURL} 
                alt={formData.name}
                className="w-32 h-32 rounded-3xl border border-black/5 object-cover"
              />
            </div>
            
            <button
              onClick={() => setShowImagePicker(!showImagePicker)}
              className="px-6 py-3 rounded-full bg-[#F2F2F2] text-[#1A1A1A] font-medium hover:bg-[#E8E8E8] transition-all"
            >
              تغيير الصورة
            </button>
          </div>
          
          {showImagePicker && (
            <div className="animate-fade-in">
              <div className="grid grid-cols-4 gap-4">
                {avatarOptions.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(url)}
                    className={`rounded-2xl overflow-hidden border-2 transition-all hover:scale-105 ${
                      formData.photoURL === url 
                        ? 'border-[#1A1A1A]' 
                        : 'border-black/5 hover:border-black/20'
                    }`}
                  >
                    <img 
                      src={url} 
                      alt={`Avatar ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Name Field */}
        <div>
          <label className="text-[#666666] text-xs tracking-wider block mb-4">الاسم الكامل</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-0 py-6 text-2xl font-medium text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent"
            placeholder="أدخل اسمك الكامل"
          />
        </div>

        {/* Email Field */}
        <div>
          <label className="text-[#666666] text-xs tracking-wider block mb-4">البريد الإلكتروني</label>
          <input
            type="email"
            value={formData.email}
            disabled
            className="w-full px-0 py-6 text-2xl font-medium text-[#999999] border-b-2 border-[#F2F2F2] bg-transparent cursor-not-allowed"
          />
          <p className="text-sm text-[#999999] mt-3 font-light">
            البريد الإلكتروني لا يمكن تغييره لأسباب أمنية
          </p>
        </div>

        {/* Phone Field */}
        <div>
          <label className="text-[#666666] text-xs tracking-wider block mb-4">
            رقم الجوال <span className="text-[#999999]">(اختياري)</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+966 5XX XXX XXX"
            className="w-full px-0 py-6 text-2xl font-medium text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
          />
        </div>

        {/* Save Button */}
        <div className="pt-8">
          <button
            onClick={handleSave}
            className="w-full bg-[#1A1A1A] text-white rounded-full py-5 font-medium hover:bg-[#C9A860] transition-all flex items-center justify-center gap-3"
          >
            <Check className="w-5 h-5" strokeWidth={2} />
            <span>حفظ التغييرات</span>
          </button>
        </div>

        {/* Security Note */}
        <div className="bg-[#F2F2F2] rounded-3xl p-8 mt-8">
          <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">أمان معلوماتك</h3>
          <p className="text-[#666666] font-light leading-relaxed">
            جميع بياناتك محفوظة بشكل آمن ولن يتم مشاركتها مع أي أطراف خارجية. نحن ملتزمون بحماية خصوصيتك.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#F2F2F2] rounded-2xl p-6 text-center">
            <p className="text-sm text-[#666666] mb-2">عضو منذ</p>
            <p className="text-2xl font-bold text-[#1A1A1A]">2026</p>
          </div>
          <div className="bg-[#F2F2F2] rounded-2xl p-6 text-center">
            <p className="text-sm text-[#666666] mb-2">الحالة</p>
            <p className="text-2xl font-bold text-[#1A1A1A]">نشط</p>
          </div>
          <div className="bg-[#C9A860]/10 rounded-2xl p-6 text-center border border-[#C9A860]/20">
            <p className="text-sm text-[#C9A860] mb-2">موثق</p>
            <p className="text-2xl font-bold text-[#C9A860]">✓</p>
          </div>
        </div>
      </div>
    </div>
  );
}