import { ArrowRight, Shield, Lock, Eye, Database, Users, FileText } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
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
        <h1 className="text-[#1E293B] text-3xl font-extrabold">سياسة الخصوصية</h1>
      </div>

      {/* Introduction Card */}
      <div className="bg-[#C9DBBF] rounded-3xl p-6 shadow-soft mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-[#1E293B] text-xl font-bold mb-2">حماية خصوصيتك أولويتنا</h2>
            <p className="text-[#1E293B]/80 text-base leading-relaxed">
              نلتزم في ALRAWANE ENTREPRISES بحماية خصوصيتك وأمان بياناتك الشخصية. هذه السياسة توضح كيفية جمع واستخدام وحماية معلوماتك.
            </p>
          </div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-center mb-6">
        <p className="text-[#64748B] text-sm">
          آخر تحديث: 2 مارس 2026
        </p>
      </div>

      {/* Privacy Sections */}
      <div className="space-y-4">
        {/* Data Collection */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Database className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">جمع البيانات</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                نقوم بجمع البيانات التالية لتحسين تجربتك:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>المعلومات الشخصية (الاسم، البريد الإلكتروني، رقم الهاتف)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>معلومات الجهاز ونوع نظام التشغيل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>سجل الجلسات والدعم التقني</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>معلومات الاتصال بالإنترنت</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Usage */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Eye className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">استخدام البيانات</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                نستخدم بياناتك للأغراض التالية:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>تقديم خدمات الدعم التقني عن بُعد</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>تحسين جودة الخدمة وتجربة المستخدم</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>التواصل معك بخصوص الجلسات والتحديثات</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>ضمان أمان وسلامة المنصة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lock className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">حماية البيانات</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                نطبق إجراءات أمنية صارمة لحماية بياناتك:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>تشفير SSL/TLS لجميع البيانات المنقولة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>خوادم آمنة محمية بجدران نارية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>وصول محدود للبيانات الشخصية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>نسخ احتياطية دورية ومراقبة مستمرة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Data Sharing */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">مشاركة البيانات</h3>
              <p className="text-[#64748B] text-base leading-relaxed">
                نحن لا نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4 mt-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>بموافقتك الصريحة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>للامتثال للقوانين والأنظمة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>لحماية حقوقنا وأمان المستخدمين</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">حقوقك</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                لديك الحق في:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>الوصول إلى بياناتك الشخصية ومراجعتها</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>تصحيح أو تحديث معلوماتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>حذف حسابك وبياناتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>الاعتراض على معالجة بياناتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>طلب نسخة من بياناتك</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Card */}
      <div className="bg-[#60A5FA]/10 rounded-2xl p-6 border border-[#60A5FA]/30 mt-6">
        <h3 className="text-[#1E293B] text-lg font-bold mb-2">هل لديك أسئلة؟</h3>
        <p className="text-[#64748B] text-base leading-relaxed mb-4">
          إذا كان لديك أي استفسار بخصوص سياسة الخصوصية، يمكنك التواصل معنا:
        </p>
        <div className="space-y-2 text-[#64748B] text-base">
          <p>📧 البريد الإلكتروني: privacy@alrawane.com</p>
          <p>📞 الهاتف: +966 50 123 4567</p>
        </div>
      </div>
    </div>
  );
}
