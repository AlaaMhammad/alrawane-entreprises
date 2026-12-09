import { ArrowRight, Phone, Mail, MessageCircle, BookOpen, Video, FileQuestion, Clock, CheckCircle } from 'lucide-react';

interface HelpSupportProps {
  onBack: () => void;
}

export function HelpSupport({ onBack }: HelpSupportProps) {
  const faqs = [
    {
      question: 'كيف أبدأ جلسة دعم تقني؟',
      answer: 'اضغط على زر "طلب دعم" من الصفحة الرئيسية، اختر المشكلة، ثم حدد المختص المناسب. سيتم التواصل معك خلال دقائق.',
      icon: Video,
      color: '#C9DBBF'
    },
    {
      question: 'هل الخدمة متوفرة على مدار الساعة؟',
      answer: 'نعم، فريق الدعم متاح 24/7 لمساعدتك في أي وقت. يمكنك حجز جلسة فورية أو جدولة موعد مسبق.',
      icon: Clock,
      color: '#60A5FA'
    },
    {
      question: 'كيف أضمن أمان بياناتي؟',
      answer: 'جميع الجلسات مشفرة بتقنية SSL/TLS. نحن لا نقوم بتسجيل أو حفظ أي بيانات شخصية دون موافقتك.',
      icon: CheckCircle,
      color: '#BFDBD7'
    },
    {
      question: 'ماذا أفعل إذا واجهت مشكلة في الاتصال؟',
      answer: 'تأكد من سرعة الإنترنت، جرب إعادة تشغيل التطبيق، أو تواصل مع الدعم الفني لمساعدتك فوراً.',
      icon: FileQuestion,
      color: '#FBBF24'
    }
  ];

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
        <h1 className="text-[#1E293B] text-3xl font-extrabold">المساعدة والدعم</h1>
      </div>

      {/* Introduction Card */}
      <div className="bg-[#60A5FA] rounded-3xl p-6 shadow-soft mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-6 h-6 text-white" strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-white text-xl font-bold mb-2">نحن هنا لمساعدتك</h2>
            <p className="text-white/90 text-base leading-relaxed">
              فريقنا متاح على مدار الساعة للإجابة على أسئلتك وحل أي مشكلة قد تواجهها.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Contact Options */}
      <div className="mb-6">
        <h2 className="text-[#1E293B] text-xl font-bold mb-4">تواصل معنا</h2>
        <div className="space-y-3">
          {/* Phone */}
          <button className="w-full bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#C9DBBF]/20 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#C9DBBF]" strokeWidth={2} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-[#1E293B] font-bold text-lg">الاتصال الهاتفي</p>
                <p className="text-[#64748B] text-sm">متاح على مدار الساعة</p>
              </div>
              <div className="text-[#1E293B] font-bold">+966 50 123 4567</div>
            </div>
          </button>

          {/* Email */}
          <button className="w-full bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#60A5FA]/20 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#60A5FA]" strokeWidth={2} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-[#1E293B] font-bold text-lg">البريد الإلكتروني</p>
                <p className="text-[#64748B] text-sm">نرد خلال 24 ساعة</p>
              </div>
              <div className="text-[#1E293B] font-bold text-sm">support@alrawane.com</div>
            </div>
          </button>

          {/* Live Chat */}
          <button className="w-full bg-[#C9DBBF] rounded-2xl p-5 shadow-soft hover:shadow-medium transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/30 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
              </div>
              <div className="flex-1 text-right">
                <p className="text-[#1E293B] font-bold text-lg">الدردشة المباشرة</p>
                <p className="text-[#1E293B]/80 text-sm">ابدأ محادثة فورية الآن</p>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#1E293B] animate-pulse-soft" />
            </div>
          </button>
        </div>
      </div>

      {/* FAQs */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
          <h2 className="text-[#1E293B] text-xl font-bold">الأسئلة الشائعة</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-soft border border-[#E2E8F0]">
              <div className="flex items-start gap-4 mb-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${faq.color}20` }}
                >
                  <faq.icon className="w-5 h-5" style={{ color: faq.color }} strokeWidth={2} />
                </div>
                <h3 className="text-[#1E293B] text-lg font-bold">{faq.question}</h3>
              </div>
              <p className="text-[#64748B] text-base leading-relaxed mr-14">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-[#BFDBD7]/20 rounded-2xl p-6 border border-[#BFDBD7]/30">
        <h3 className="text-[#1E293B] text-lg font-bold mb-3">موارد إضافية</h3>
        <div className="space-y-3">
          <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-soft transition-all">
            <span className="text-[#1E293B] font-bold">دليل الاستخدام</span>
            <span className="text-[#64748B]">←</span>
          </button>
          <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-soft transition-all">
            <span className="text-[#1E293B] font-bold">فيديوهات تعليمية</span>
            <span className="text-[#64748B]">←</span>
          </button>
          <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between hover:shadow-soft transition-all">
            <span className="text-[#1E293B] font-bold">نصائح وحيل</span>
            <span className="text-[#64748B]">←</span>
          </button>
        </div>
      </div>

      {/* Emergency Support */}
      <div className="bg-[#FBBF24]/10 rounded-2xl p-6 border border-[#FBBF24]/30 mt-6">
        <h3 className="text-[#1E293B] text-lg font-bold mb-2">دعم الطوارئ</h3>
        <p className="text-[#64748B] text-base leading-relaxed mb-4">
          في حالة الطوارئ أو المشاكل الحرجة، تواصل معنا فوراً على الرقم الساخن:
        </p>
        <a 
          href="tel:+966501234567"
          className="block bg-[#FBBF24] text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-[#FBBF24]/90 transition-all"
        >
          📞 +966 50 123 4567
        </a>
      </div>
    </div>
  );
}
