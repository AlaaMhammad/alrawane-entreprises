import { ArrowRight, FileText, CheckCircle, AlertCircle, Scale, UserCheck, Ban, RefreshCw } from 'lucide-react';

interface TermsConditionsProps {
  onBack: () => void;
}

export function TermsConditions({ onBack }: TermsConditionsProps) {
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
        <h1 className="text-[#1E293B] text-3xl font-extrabold">الشروط والأحكام</h1>
      </div>

      {/* Introduction Card */}
      <div className="bg-[#60A5FA] rounded-3xl p-6 shadow-soft mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <Scale className="w-6 h-6 text-white" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-white text-xl font-bold mb-2">اتفاقية الاستخدام</h2>
            <p className="text-white/90 text-base leading-relaxed">
              باستخدامك لمنصة ALRAWANE ENTREPRISES، فإنك توافق على الشروط والأحكام التالية. يرجى قراءتها بعناية.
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

      {/* Terms Sections */}
      <div className="space-y-4">
        {/* Acceptance of Terms */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-[#C9DBBF]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">قبول الشروط</h3>
              <p className="text-[#64748B] text-base leading-relaxed">
                بالوصول إلى هذه المنصة واستخدامها، فإنك توافق على الالتزام بهذه الشروط والأحكام وسياسة الخصوصية الخاصة بنا. إذا كنت لا توافق على أي جزء من هذه الشروط�� يجب عليك عدم استخدام المنصة.
              </p>
            </div>
          </div>
        </div>

        {/* Service Description */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">وصف الخدمة</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                ALRAWANE ENTREPRISES توفر خدمات الدعم التقني عن بُعد، بما في ذلك:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>مساعدة فنية للأجهزة والبرامج</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>جلسات فيديو مباشرة مع مختصين</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>خدمة عملاء متاحة على مدار الساعة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#60A5FA] mt-1">•</span>
                  <span>حلول مخصصة لكبار السن</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Responsibilities */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <UserCheck className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">مسؤوليات المستخدم</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                كمستخدم للمنصة، أنت توافق على:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>تقديم معلومات صحيحة ودقيقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>الحفاظ على سرية بيانات تسجيل الدخول</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>استخدام المنصة بطريقة قانونية وأخلاقية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>احترام المختصين وعدم الإساءة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#BFDBD7] mt-1">•</span>
                  <span>إبلاغنا فوراً بأي انتهاك أمني</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment and Fees */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-5 h-5 text-[#C9DBBF]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">الرسوم والدفع</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                معلومات الرسوم والاشتراكات:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>يتم تحديد الأسعار وفقاً لنوع الخدمة المطلوبة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>الدفع يتم بشكل آمن عبر بوابات معتمدة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>يمكن إلغاء الاشتراك في أي وقت</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C9DBBF] mt-1">•</span>
                  <span>استرداد المبالغ يخضع لسياسة الاسترداد</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Prohibited Activities */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#EF4444]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Ban className="w-5 h-5 text-[#EF4444]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">الأنشطة المحظورة</h3>
              <p className="text-[#64748B] text-base leading-relaxed mb-3">
                يُحظر استخدام المنصة في:
              </p>
              <ul className="space-y-2 text-[#64748B] text-base mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">•</span>
                  <span>أي أنشطة غير قانونية أو احتيالية</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">•</span>
                  <span>التحرش أو الإساءة للآخرين</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">•</span>
                  <span>نشر برمجيات ضارة أو فيروسات</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">•</span>
                  <span>محاولة اختراق أو إتلاف المنصة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#EF4444] mt-1">•</span>
                  <span>استخدام حسابات وهمية أو متعددة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#FBBF24]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-[#FBBF24]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">إخلاء المسؤولية</h3>
              <p className="text-[#64748B] text-base leading-relaxed">
                نبذل قصارى جهدنا لتقديم خدمة عالية الجودة، لكن لا يمكننا ضمان أن الخدمة ستكون خالية من الأخطاء أو متاحة دائماً. نحن غير مسؤولين عن أي أضرار مباشرة أو غير مباشرة قد تنتج عن استخدام المنصة.
              </p>
            </div>
          </div>
        </div>

        {/* Changes to Terms */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <RefreshCw className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">التعديلات على الشروط</h3>
              <p className="text-[#64748B] text-base leading-relaxed">
                نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار على المنصة. استمرارك في استخدام المنصة بعد التعديلات يعني موافقتك على الشروط الجديدة.
              </p>
            </div>
          </div>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 bg-[#BFDBD7]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Scale className="w-5 h-5 text-[#1E293B]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[#1E293B] text-lg font-bold mb-2">القانون الساري</h3>
              <p className="text-[#64748B] text-base leading-relaxed">
                تخضع هذه الشروط والأحكام وتفسر وفقاً لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن هذه الشروط يخضع للاختصاص القضائي الحصري لمحاكم المملكة.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact for Legal */}
      <div className="bg-[#C9DBBF]/20 rounded-2xl p-6 border border-[#C9DBBF]/30 mt-6">
        <h3 className="text-[#1E293B] text-lg font-bold mb-2">استفسارات قانونية؟</h3>
        <p className="text-[#64748B] text-base leading-relaxed mb-4">
          للاستفسارات القانونية أو المتعلقة بالشروط والأحكام، يرجى التواصل معنا:
        </p>
        <div className="space-y-2 text-[#64748B] text-base">
          <p>📧 legal@alrawane.com</p>
          <p>📞 +966 50 123 4567</p>
        </div>
      </div>

      {/* Acceptance Button */}
      <div className="mt-6 bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
        <p className="text-center text-[#64748B] text-sm mb-4">
          باستخدامك للمنصة، فإنك تقر بأنك قد قرأت وفهمت ووافقت على هذه الشروط والأحكام.
        </p>
        <button className="w-full bg-[#60A5FA] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#60A5FA]/90 transition-all">
          أوافق على الشروط والأحكام
        </button>
      </div>
    </div>
  );
}
