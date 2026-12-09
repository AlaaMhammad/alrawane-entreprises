import { Order } from '../App';
import { ArrowLeft } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, onViewProfile, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  const services = [
    {
      title: 'استكشاف الأحياء',
      subtitle: 'دليلك الشامل للمناطق السكنية',
      image: 'https://images.unsplash.com/photo-1766227550215-d51a47c55d61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      span: 'col-span-2'
    },
    {
      title: 'خدمات النقل اللوجستي',
      subtitle: 'نقل احترافي وآمن',
      image: 'https://images.unsplash.com/photo-1601912552080-0fb89fd08042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      span: 'col-span-1'
    },
    {
      title: 'إدارة العقود والوثائق',
      subtitle: 'مساعدة قانونية متكاملة',
      image: 'https://images.unsplash.com/photo-1537655949728-d4e1c7c7bf90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      span: 'col-span-1'
    },
    {
      title: 'التعبئة والتغليف',
      subtitle: 'حماية ممتلكاتك الثمينة',
      image: 'https://images.unsplash.com/photo-1750174541233-60304d476968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      span: 'col-span-1'
    },
    {
      title: 'التصميم الداخلي',
      subtitle: 'مساحتك الجديدة بلمسة عصرية',
      image: 'https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      span: 'col-span-1'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1630995143317-b2a5f10037a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Modern Architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80" />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8 pb-16">
          <div className="max-w-3xl space-y-6 animate-slide-up">
            <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
              خطوتك التالية<br />نحو مسكنك الجديد
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              تجربة متكاملة للانتقال والاستقرار في مسكنك المثالي
            </p>
          </div>
        </div>
      </div>

      {/* Active Orders Section */}
      {pendingOrders.length > 0 && (
        <div className="px-8 py-12 border-b border-black/5">
          <div className="mb-8">
            <label className="text-[#666666] text-xs tracking-wider">الحجوزات النشطة</label>
            <h2 className="text-3xl font-bold text-[#1A1A1A] mt-2">خدماتك الحالية</h2>
          </div>
          <div className="space-y-4">
            {pendingOrders.slice(0, 2).map((order) => (
              <button
                key={order.id}
                onClick={onViewHistory}
                className="w-full bg-[#F2F2F2] rounded-3xl p-8 text-right hover:bg-[#E8E8E8] transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-4 py-1 rounded-full text-xs font-medium ${
                        order.status === 'pending' 
                          ? 'bg-[#C9A860] text-white' 
                          : 'bg-[#1A1A1A] text-white'
                      }`}>
                        {order.status === 'pending' ? 'قيد الانتظار' : 'جاري التنفيذ'}
                      </span>
                    </div>
                    <p className="text-2xl font-semibold text-[#1A1A1A] mb-2">
                      {order.date} • {order.time}
                    </p>
                    <p className="text-[#666666]">{order.address}</p>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={1} />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="px-8 py-16">
        <div className="mb-12">
          <label className="text-[#666666] text-xs tracking-wider">الخدمات المتاحة</label>
          <h2 className="text-4xl font-bold text-[#1A1A1A] mt-2">كيف يمكننا مساعدتك؟</h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={onSelectService}
              className={`${service.span} relative h-80 rounded-3xl overflow-hidden group`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img 
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black/90" />
              
              <div className="absolute bottom-0 right-0 p-8 text-right">
                <h3 className="text-white text-2xl font-bold mb-2 leading-tight">
                  {service.title}
                </h3>
                <p className="text-white/80 text-sm font-light">
                  {service.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Market Insights Section */}
      <div className="px-8 py-16 bg-[#F2F2F2]">
        <div className="mb-12">
          <label className="text-[#666666] text-xs tracking-wider">رؤى السوق</label>
          <h2 className="text-4xl font-bold text-[#1A1A1A] mt-2">آخر التحديثات</h2>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {[
            {
              title: 'أفضل الأحياء للعائلات',
              category: 'دليل',
              image: 'https://images.unsplash.com/photo-1766227550215-d51a47c55d61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
            },
            {
              title: 'نصائح الانتقال السلس',
              category: 'مقال',
              image: 'https://images.unsplash.com/photo-1601912552080-0fb89fd08042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
            },
            {
              title: 'اتجاهات العقارات 2026',
              category: 'تحليل',
              image: 'https://images.unsplash.com/photo-1630995143317-b2a5f10037a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
            }
          ].map((insight, index) => (
            <div key={index} className="bg-white rounded-3xl overflow-hidden group cursor-pointer">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={insight.image}
                  alt={insight.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
                <span className="absolute top-4 right-4 px-3 py-1 bg-white text-[#1A1A1A] text-xs font-medium rounded-full">
                  {insight.category}
                </span>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-[#1A1A1A] leading-tight">
                  {insight.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-8 py-20 text-center">
        <h2 className="text-5xl font-bold text-[#1A1A1A] mb-6">جاهز للبدء؟</h2>
        <p className="text-xl text-[#666666] mb-12 max-w-2xl mx-auto font-light">
          دعنا نساعدك في جعل انتقالك تجربة سلسة ومريحة
        </p>
        <button 
          onClick={onSelectService}
          className="bg-[#1A1A1A] text-white px-12 py-5 rounded-full text-lg font-medium hover:bg-[#C9A860] transition-all inline-flex items-center gap-3"
        >
          <span>ابدأ رحلتك</span>
          <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}