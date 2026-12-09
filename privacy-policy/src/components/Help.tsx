import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [activeCategory, setActiveCategory] = useState('general');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#afd68b] via-gray-50 to-[#667855] pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#667855] to-[#afd68b] p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                🚚
              </div>
              <h1 className="text-white text-xl font-bold">المساعدة والدعم</h1>
            </div>
            <p className="text-white/80 text-sm">الأسئلة الشائعة والمساعدة</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-br from-[#667855] to-[#afd68b] p-5 rounded-2xl text-white hover:from-[#566644] hover:to-[#9ec67a] transition-all shadow-lg active:scale-95">
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">اتصل بنا</p>
          </button>
          <button className="bg-gradient-to-br from-green-500 to-green-600 p-5 rounded-2xl text-white hover:from-green-600 hover:to-green-700 transition-all shadow-lg active:scale-95">
            <MessageSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">واتساب</p>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border-2 border-[#667855]/20">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory('general')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'general'
                  ? 'bg-gradient-to-r from-[#667855] to-[#afd68b] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-[#afd68b]/20'
              }`}
            >
              عام
            </button>
            <button
              onClick={() => setActiveCategory('booking')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'booking'
                  ? 'bg-gradient-to-r from-[#667855] to-[#afd68b] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-[#afd68b]/20'
              }`}
            >
              الحجز
            </button>
            <button
              onClick={() => setActiveCategory('payment')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-[#667855] to-[#afd68b] text-white shadow-lg'
                  : 'text-gray-600 hover:bg-[#afd68b]/20'
              }`}
            >
              الدفع
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#afd68b] rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-[#667855]" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {activeCategory === 'general' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز خدمة نقل؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز خدمة من خلال الضغط على زر "احجز الآن" في الشاشة الرئيسية، ثم اختيار نوع الخدمة (نقل الأثاث، التعبئة والتغليف، فك وتركيب، التنظيف، التخزين، أو البحث عن سكن) وملء التفاصيل المطلوبة.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 6 خدمات: نقل الأثاث والعفش (200 ر.س/ساعة)، التعبئة والتغليف (150 ر.س/ساعة)، فك وتركيب الأثاث (180 ر.س/ساعة)، التنظيف قبل/بعد الانتقال (160 ر.س/ساعة)، التخزين المؤقت (120 ر.س/يوم)، والبحث عن سكن (250 ر.س/جلسة). جميع الأسعار شاملة الضريبة 15%.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني إلغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء قبل 24-48 ساعة يتطلب رسوم 30%، وأقل من 24 ساعة يتطلب رسوم 60% من قيمة الحجز.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل توفرون مواد التغليف؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، نوفر جميع مواد التغليف اللازمة (كراتين، بلاستيك فقاعي، شريط لاصق، إلخ) ضمن خدمة التعبئة والتغليف. المواد عالية الجودة لحماية ممتلكاتك.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني طلب عدة خدمات معاً؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك حجز أكثر من خدمة في نفس الوقت (مثل: التعبئة + النقل + التنظيف) للحصول على خدمة متكاملة. تواصل معنا لترتيب الحجز المركب.</p>
                  </div>
                </details>
                <details key={5} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل العمال مدربون ومؤمنون؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع عمالنا مدربون احترافياً على التعامل مع الأثاث والممتلكات بحرص. كما أن الفريق مؤمن ضد الحوادث والأضرار لراحة بالك.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'booking' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف يتم احتساب السعر؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يتم احتساب السعر بناءً على: نوع الخدمة × عدد الساعات/الأيام × عدد العمال + ضريبة القيمة المضافة 15%. السعر النهائي يظهر لك قبل تأكيد الحجز.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كم يستغرق نقل الأثاث؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">تعتمد المدة على حجم الأثاث والمسافة: منزل صغير (2-4 ساعات)، منزل متوسط (4-6 ساعات)، منزل كبير (يوم كامل أو أكثر). نقدم تقديراً للوقت عند الحجز.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني تعديل الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك تعديل الحجز قبل 24 ساعة من موعد الخدمة من خلال صفحة "حجوزاتي". التعديلات تشمل التاريخ والوقت وعدد العمال والخدمات.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل توفرون شاحنات مجهزة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، لدينا شاحنات مجهزة بأحجام مختلفة (صغيرة، متوسطة، كبيرة) مناسبة لجميع احتياجات النقل. جميع الشاحنات مؤمنة وصيانتها دورية.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يجب أن أكون موجوداً؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، ننصح بالتواجد في بداية الخدمة لتوجيه الفريق وتحديد الأولويات. يمكنك المغادرة بعد ذلك إذا كنت مطمئناً.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'payment' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي طرق الدفع المتاحة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">حالياً نوفر الدفع النقدي عند بدء الخدمة. السعر النهائي يشمل جميع المواد والأدوات والعمال وضريبة القيمة المضافة 15%.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">متى يتم الدفع؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يتم الدفع النقدي عند وصول الفريق وقبل بدء الخدمة. سيتم إصدار فاتورة رسمية بالمبلغ المدفوع.</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل توجد رسوم إضافية؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">لا توجد رسوم إضافية أو خفية. السعر المعروض عند الحجز هو السعر النهائي شامل كل شيء بما في ذلك الضريبة 15%.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-[#afd68b]/30 to-[#667855]/20 rounded-xl hover:from-[#afd68b]/50 hover:to-[#667855]/30 border border-[#667855]/20 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني الحصول على فاتورة؟</span>
                    <ChevronRight className="w-4 h-4 text-[#667855] group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، سيتم إصدار فاتورة ضريبية رسمية بعد كل حجز. يمكنك الوصول إلى جميع فواتيرك من صفحة "حجوزاتي".</p>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#afd68b] rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-[#667855]" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-[#afd68b]/30 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#afd68b] rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#667855]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@haroun.services</p>
              </div>
            </div>
            
            <div className="bg-[#afd68b]/30 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#afd68b] rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#667855]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 888 999</p>
              </div>
            </div>
            
            <div className="bg-[#afd68b]/30 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-[#afd68b] rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-[#667855]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="https://haroun.services" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-[#667855] hover:text-[#556644] font-medium hover:underline"
                >
                  haroun.services
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-[#afd68b] to-[#667855] rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/90 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#667855]" />
            </div>
            <h3 className="text-white font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/90 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="bg-white/90 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-[#667855] to-[#afd68b] rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl shadow-lg">
            🚚
          </div>
          <p className="text-gray-800 font-medium mb-1">HAROUN SERVICES</p>
          <p className="text-sm text-gray-600">خدمات الانتقال والسكن المتكاملة</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}
