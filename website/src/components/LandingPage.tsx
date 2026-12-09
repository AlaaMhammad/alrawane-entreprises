import { useState } from 'react';
import { Phone, Shield, Clock, Star, Download, MessageSquare, ChevronLeft, ChevronRight, Mail, MapPin, Send, Smartphone, BookOpen } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onGetStarted: () => void;
  onNavigateToBlog: () => void;
}

export function LandingPage({ onGetStarted, onNavigateToBlog }: LandingPageProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'أحمد محمود',
      age: 68,
      photo: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400',
      rating: 5,
      text: 'خدمة رائعة! ساعدوني في إصلاح مشاكل الكمبيوتر بطريقة سهلة وواضحة. الفريق محترف جداً وصبور معي.'
    },
    {
      id: 2,
      name: 'فاطمة العلي',
      age: 72,
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
      rating: 5,
      text: 'أشعر بالأمان والراحة عند التعامل مع مختصي ALRAWANE. حلوا مشكلة الهاتف بسرعة ومهنية عالية.'
    },
    {
      id: 3,
      name: 'عبدالله السالم',
      age: 65,
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 5,
      text: 'تطبيق سهل الاستخدام والدعم متاح دائماً. ممتن لهذه الخدمة التي جعلت حياتي أسهل بكثير.'
    },
    {
      id: 4,
      name: 'مريم الحسن',
      age: 70,
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      rating: 5,
      text: 'الدعم الفني عن بُعد أصبح سهلاً مع ALRAWANE. المختصون متعاونون جداً ويشرحون كل شيء بوضوح.'
    }
  ];

  const features = [
    {
      icon: <Shield className="w-8 h-8" strokeWidth={2.5} />,
      title: 'آمن ومضمون',
      description: 'جميع الجلسات مشفرة وآمنة بنسبة 100%'
    },
    {
      icon: <Clock className="w-8 h-8" strokeWidth={2.5} />,
      title: 'دعم على مدار الساعة',
      description: 'متاحون 24/7 لمساعدتك في أي وقت'
    },
    {
      icon: <Phone className="w-8 h-8" strokeWidth={2.5} />,
      title: 'دعم عن بُعد',
      description: 'حل ��شاكلك التقنية من منزلك بكل سهولة'
    },
    {
      icon: <Star className="w-8 h-8" strokeWidth={2.5} />,
      title: 'مختصون معتمدون',
      description: 'فريق من الخبراء المدربين على أعلى مستوى'
    }
  ];

  const stats = [
    { number: '5000+', label: 'عميل راضٍ' },
    { number: '98%', label: 'معدل الرضا' },
    { number: '24/7', label: 'دعم متواصل' },
    { number: '15+', label: 'مختص معتمد' }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form:', contactForm);
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] to-white pt-20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-[#E2E8F0] shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center p-2">
                <img src={logo} alt="ALRAWANE ENTREPRISES" className="w-full h-full object-contain" />
              </div>
              <div className="text-right">
                <h1 className="text-xl font-extrabold text-[#1E293B]">ALRAWANE ENTREPRISES</h1>
                <p className="text-xs text-[#64748B]">الدعم التقني عن بُعد</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={onNavigateToBlog}
                className="hidden md:flex items-center gap-2 text-[#1E293B] hover:text-[#60A5FA] transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">المدونة</span>
              </button>
              <a href="#features" className="hidden md:block text-[#1E293B] hover:text-[#60A5FA] transition-colors font-medium">
                المميزات
              </a>
              <a href="#testimonials" className="hidden md:block text-[#1E293B] hover:text-[#60A5FA] transition-colors font-medium">
                آراء العملاء
              </a>
              <a href="#contact" className="hidden md:block text-[#1E293B] hover:text-[#60A5FA] transition-colors font-medium">
                تواصل معنا
              </a>
              <button
                onClick={onGetStarted}
                className="bg-[#60A5FA] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#3B82F6] transition-all shadow-soft hover:shadow-medium"
              >
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        {/* Background decorative circles */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-[#C9DBBF]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-[#BFDBD7]/20 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-right space-y-6 animate-fade-in">
              <div className="inline-block bg-[#60A5FA]/10 px-4 py-2 rounded-full">
                <p className="text-[#60A5FA] font-bold text-sm">✨ منصة الدعم التقني الأولى لكبار السن</p>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold text-[#1E293B] leading-tight">
                دعم تقني آمن
                <span className="block text-[#60A5FA]">وسهل الاستخدام</span>
              </h1>
              
              <p className="text-xl text-[#64748B] leading-relaxed">
                نساعد كبار السن في حل مشاكلهم التقنية عن بُعد بطريقة آمنة ومريحة. فريق من المختصين المحترفين متاح على مدار الساعة.
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-[#C9DBBF] to-[#BFDBD7] text-[#1E293B] px-8 py-4 rounded-3xl font-extrabold text-lg shadow-strong hover:shadow-medium hover:scale-[0.98] transition-all"
                >
                  ابدأ الآن مجاناً
                </button>
                <a
                  href="#download"
                  className="bg-white text-[#1E293B] px-8 py-4 rounded-3xl font-bold text-lg shadow-soft hover:shadow-medium transition-all border-2 border-[#E2E8F0]"
                >
                  تحميل التطبيق
                </a>
              </div>

              <div className="pt-6">
                <p className="text-sm text-[#64748B] mb-3">تم تطوير المنصة بواسطة:</p>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-soft hover:shadow-medium transition-all border border-[#E2E8F0] group"
                >
                  <div className="text-right">
                    <p className="font-bold text-[#1E293B] group-hover:text-[#60A5FA] transition-colors">Hoska Dev</p>
                    <p className="text-xs text-[#64748B]">شريكك في التحول الرقمي</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6] rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    H
                  </div>
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative z-10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691030817-a6271a533c42?w=800"
                  alt="كبار السن يستخدمون التكنولوجيا"
                  className="rounded-3xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-[#C9DBBF]/30 to-[#BFDBD7]/30 rounded-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-white border border-[#E2E8F0] shadow-soft hover:shadow-medium transition-all"
              >
                <p className="text-4xl md:text-5xl font-extrabold text-[#60A5FA] mb-2">{stat.number}</p>
                <p className="text-[#64748B] font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-4">
              لماذا ALRAWANE؟
            </h2>
            <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
              نقدم أفضل تجربة دعم تقني مصممة خصيصاً لكبار السن
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-soft hover:shadow-strong transition-all border border-[#E2E8F0] group hover:scale-105 duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#60A5FA]/20 to-[#3B82F6]/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-[#60A5FA]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1E293B] mb-3 text-right">{feature.title}</h3>
                <p className="text-[#64748B] text-right leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6 bg-gradient-to-b from-white to-[#F8FAFC]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-4">
              آراء عملائنا
            </h2>
            <p className="text-xl text-[#64748B]">
              اكتشف تجارب عملائنا السعداء
            </p>
          </div>

          <div className="relative">
            <div className="bg-white rounded-3xl shadow-strong p-8 md:p-12 border border-[#E2E8F0]">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-xl border-4 border-[#C9DBBF]/30">
                    <ImageWithFallback
                      src={testimonials[currentTestimonial].photo}
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="flex-1 text-right">
                  <div className="flex items-center justify-end gap-1 mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </div>
                  
                  <p className="text-xl text-[#1E293B] leading-relaxed mb-6">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  
                  <div>
                    <p className="font-bold text-[#1E293B] text-lg">{testimonials[currentTestimonial].name}</p>
                    <p className="text-[#64748B]">{testimonials[currentTestimonial].age} عاماً</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-soft hover:shadow-medium transition-all flex items-center justify-center text-[#60A5FA] border border-[#E2E8F0]"
              >
                <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial ? 'bg-[#60A5FA] w-8' : 'bg-[#E2E8F0]'
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-soft hover:shadow-medium transition-all flex items-center justify-center text-[#60A5FA] border border-[#E2E8F0]"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-6 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              حمّل التطبيق الآن
            </h2>
            <p className="text-xl text-white/90">
              متوفر على جميع الأجهزة والمنصات
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-3xl p-8 hover:bg-white/20 transition-all group"
            >
              <div className="flex items-center gap-4 text-right">
                <div className="flex-1">
                  <p className="text-white/80 text-sm mb-1">متوفر على</p>
                  <p className="text-white font-extrabold text-2xl">Google Play</p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Download className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
              </div>
            </a>

            <a
              href="#"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-3xl p-8 hover:bg-white/20 transition-all group"
            >
              <div className="flex items-center gap-4 text-right">
                <div className="flex-1">
                  <p className="text-white/80 text-sm mb-1">متوفر على</p>
                  <p className="text-white font-extrabold text-2xl">App Store</p>
                </div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Smartphone className="w-8 h-8 text-white" strokeWidth={2.5} />
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#F8FAFC]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-4">
              تواصل معنا
            </h2>
            <p className="text-xl text-[#64748B]">
              نحن هنا للإجابة على جميع استفساراتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-soft border border-[#E2E8F0]">
                <div className="flex items-start gap-4 text-right">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#1E293B] mb-2">البريد الإلكتروني</h3>
                    <p className="text-[#64748B]">support@alrawane.com</p>
                  </div>
                  <div className="w-12 h-12 bg-[#60A5FA]/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#60A5FA]" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-soft border border-[#E2E8F0]">
                <div className="flex items-start gap-4 text-right">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#1E293B] mb-2">الهاتف</h3>
                    <p className="text-[#64748B] direction-ltr text-right">+966 50 123 4567</p>
                  </div>
                  <div className="w-12 h-12 bg-[#C9DBBF]/30 rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-[#1E293B]" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-soft border border-[#E2E8F0]">
                <div className="flex items-start gap-4 text-right">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#1E293B] mb-2">العنوان</h3>
                    <p className="text-[#64748B]">الرياض، المملكة العربية السعودية</p>
                  </div>
                  <div className="w-12 h-12 bg-[#BFDBD7]/30 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#1E293B]" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#C9DBBF]/30 to-[#BFDBD7]/30 p-6 rounded-2xl border border-[#C9DBBF]/50">
                <h3 className="font-bold text-[#1E293B] mb-3 text-right">تطوير احترافي بواسطة</h3>
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block bg-white p-4 rounded-xl hover:shadow-medium transition-all"
                >
                  <div className="flex items-center gap-3 justify-end">
                    <div className="text-right">
                      <p className="font-bold text-[#1E293B]">Hoska Dev</p>
                      <p className="text-sm text-[#64748B]">حلول برمجية متكاملة</p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6] rounded-xl flex items-center justify-center text-white font-bold">
                      H
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-[#1E293B] font-bold mb-2 text-right">الاسم الك��مل</label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  required
                  className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-[#1E293B] font-bold mb-2 text-right">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  required
                  className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all"
                  placeholder="example@email.com"
                />
              </div>

              <div>
                <label className="block text-[#1E293B] font-bold mb-2 text-right">رسالتك</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <button
                type="submit"
                disabled={contactSubmitted}
                className={`w-full p-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
                  contactSubmitted
                    ? 'bg-[#C9DBBF] text-[#1E293B]'
                    : 'bg-[#60A5FA] text-white hover:bg-[#3B82F6] shadow-soft hover:shadow-medium'
                }`}
              >
                {contactSubmitted ? (
                  <>
                    <span>تم الإرسال بنجاح!</span>
                    <span className="text-xl">✓</span>
                  </>
                ) : (
                  <>
                    <span>إرسال الرسالة</span>
                    <Send className="w-5 h-5" strokeWidth={2.5} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="text-right">
              <div className="flex items-center gap-3 justify-end mb-4">
                <div>
                  <h3 className="font-bold text-lg">ALRAWANE</h3>
                  <p className="text-sm text-white/70">منصة الدعم التقني</p>
                </div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center p-2">
                  <img src={logo} alt="ALRAWANE" className="w-full h-full object-contain" />
                </div>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                نساعد كبار السن في حل مشاكلهم التقنية بطريقة آمنة ومريحة
              </p>
            </div>

            <div className="text-right">
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><a href="#download" className="hover:text-white transition-colors">تحميل التطبيق</a></li>
                <li><button onClick={onNavigateToBlog} className="hover:text-white transition-colors">المدونة</button></li>
              </ul>
            </div>

            <div className="text-right">
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><a href="#contact" className="hover:text-white transition-colors">تواصل معنا</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a></li>
              </ul>
            </div>

            <div className="text-right">
              <h4 className="font-bold mb-4">تطوير بواسطة</h4>
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-all mb-3"
              >
                <div className="flex items-center gap-3 justify-end">
                  <div>
                    <p className="font-bold">Hoska Dev</p>
                    <p className="text-xs text-white/70">شريكك في التحول الرقمي</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6] rounded-xl flex items-center justify-center font-bold">
                    H
                  </div>
                </div>
              </a>
              <div className="flex gap-3 justify-end">
                <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all">
                  <span className="text-lg">𝕏</span>
                </a>
                <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all">
                  <span className="text-lg">in</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/70 text-sm">
              © 2024 ALRAWANE ENTREPRISES. جميع الحقوق محفوظة.
            </p>
            <p className="text-white/50 text-xs mt-2">
              Powered by <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#60A5FA] hover:underline">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
