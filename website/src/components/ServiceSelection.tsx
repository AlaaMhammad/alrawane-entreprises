import { ServiceType } from '../App';
import { ArrowLeft } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

const services = [
  {
    id: 'plumbing' as ServiceType,
    name: 'نقل الأثاث والعفش',
    nameEn: 'Furniture Moving',
    description: 'فريق محترف متخصص في نقل ممتلكاتك بأمان تام مع شاحنات مجهزة بأحدث التقنيات',
    price: '200',
    image: 'https://images.unsplash.com/photo-1601912552080-0fb89fd08042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['شاحنات مجهزة', 'تأمين شامل', 'فريق محترف']
  },
  {
    id: 'electrical' as ServiceType,
    name: 'التعبئة والتغليف',
    nameEn: 'Packing Services',
    description: 'خدمات تعبئة احترافية باستخدام مواد عالية الجودة لحماية أغراضك الثمينة',
    price: '150',
    image: 'https://images.unsplash.com/photo-1750174541233-60304d476968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['مواد تغليف', 'تنظيم احترافي', 'حماية كاملة']
  },
  {
    id: 'carpentry' as ServiceType,
    name: 'فك وتركيب الأثاث',
    nameEn: 'Assembly Services',
    description: 'خبراء في فك وتركيب جميع أنواع الأثاث والأجهزة المنزلية بدقة عالية',
    price: '180',
    image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['فك وتركيب', 'أدوات احترافية', 'خبرة عالية']
  },
  {
    id: 'painting' as ServiceType,
    name: 'التنظيف قبل/بعد الانتقال',
    nameEn: 'Move Cleaning',
    description: 'تنظيف شامل ومتخصص للمنزل القديم أو الجديد بمعايير عالمية',
    price: '160',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['تنظيف شامل', 'تعقيم', 'تلميع']
  },
  {
    id: 'ac-cooling' as ServiceType,
    name: 'التخزين المؤقت',
    nameEn: 'Storage Solutions',
    description: 'مخازن آمنة ومكيفة لحفظ ممتلكاتك لفترة مؤقتة بأعلى معايير الأمان',
    price: '120',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['مخازن آمنة', 'مراقبة 24/7', 'تأمين شامل']
  },
  {
    id: 'general-maintenance' as ServiceType,
    name: 'استشارات العقارات',
    nameEn: 'Property Consultation',
    description: 'مساعدة احترافية في البحث عن المسكن المثالي والتفاوض على العقود',
    price: '250',
    image: 'https://images.unsplash.com/photo-1766227550215-d51a47c55d61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    details: ['جولات سكنية', 'استشارات قانونية', 'التفاوض']
  }
];

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Hero Header */}
      <div className="px-8 py-16 border-b border-black/5">
        <label className="text-[#666666] text-xs tracking-wider mb-4 block">الخدمات المتاحة</label>
        <h1 className="text-5xl md:text-6xl font-bold text-[#1A1A1A] mb-6 leading-tight">
          اختر الخدمة<br />المناسبة لك
        </h1>
        <p className="text-xl text-[#666666] font-light max-w-2xl">
          خدمات متكاملة لجعل تجربة انتقالك سلسة ومريحة
        </p>
      </div>

      {/* Services List */}
      <div className="px-8 py-12 space-y-8">
        {services.map((service, index) => (
          <button
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="w-full group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative h-[400px] rounded-3xl overflow-hidden">
              {/* Image */}
              <img 
                src={service.image}
                alt={service.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black/90" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-10">
                {/* Top Section */}
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <span className="text-white/60 text-sm tracking-wider font-light">
                      {service.nameEn}
                    </span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-full px-5 py-2 border border-white/20">
                    <span className="text-white text-sm font-medium">من {service.price} ر.س</span>
                  </div>
                </div>

                {/* Bottom Section */}
                <div>
                  <h3 className="text-white text-4xl font-bold mb-4 leading-tight">
                    {service.name}
                  </h3>
                  
                  <p className="text-white/90 text-lg mb-6 leading-relaxed font-light max-w-3xl">
                    {service.description}
                  </p>

                  {/* Details Tags */}
                  <div className="flex items-center gap-3 mb-6">
                    {service.details.map((detail, idx) => (
                      <span 
                        key={idx}
                        className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm border border-white/20"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-white group-hover:gap-4 transition-all">
                    <span className="text-lg font-medium">احجز الآن</span>
                    <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Section */}
      <div className="px-8 py-16 bg-[#F2F2F2] mx-8 rounded-3xl">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-5xl font-bold text-[#1A1A1A] mb-2">500+</div>
              <p className="text-[#666666] font-light">عملية نقل ناجحة</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#1A1A1A] mb-2">98%</div>
              <p className="text-[#666666] font-light">رضا العملاء</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#1A1A1A] mb-2">24/7</div>
              <p className="text-[#666666] font-light">دعم متواصل</p>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation CTA */}
      <div className="px-8 py-16 text-center">
        <h2 className="text-4xl font-bold text-[#1A1A1A] mb-4">غير متأكد من الخدمة المناسبة؟</h2>
        <p className="text-lg text-[#666666] mb-8 font-light">
          تحدث مع فريقنا واحصل على استشارة مجانية
        </p>
        <button className="bg-[#C9A860] text-white px-10 py-4 rounded-full text-base font-medium hover:bg-[#1A1A1A] transition-all">
          احصل على استشارة مجانية
        </button>
      </div>
    </div>
  );
}
