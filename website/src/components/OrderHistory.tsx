import { useState } from 'react';
import { Order } from '../App';
import { ArrowLeft } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-[#1A1A1A] text-white';
      case 'in-progress':
        return 'bg-[#C9A860] text-white';
      case 'pending':
        return 'bg-[#666666] text-white';
      case 'cancelled':
        return 'bg-[#F2F2F2] text-[#666666]';
      default:
        return 'bg-[#F2F2F2] text-[#666666]';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد المراجعة';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'plumbing':
        return 'نقل الأثاث والعفش';
      case 'electrical':
        return 'التعبئة والتغليف';
      case 'carpentry':
        return 'فك وتركيب الأثاث';
      case 'painting':
        return 'التنظيف قبل/بعد الانتقال';
      case 'ac-cooling':
        return 'التخزين المؤقت';
      case 'general-maintenance':
        return 'استشارات العقارات';
      default:
        return 'خدمة انتقال';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Hero Banner */}
      <div className="relative h-[280px] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1708474116683-c61b890c415f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb3ZpbmclMjBzZXJ2aWNlJTIwdHJ1Y2slMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcyMjk1ODY2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="خدمات الانتقال"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 px-8 pb-8">
          <label className="text-white/80 text-xs tracking-wider block mb-2">
            {orders.length} حجز إجمالي
          </label>
          <h1 className="text-5xl font-bold text-white">حجوزاتي</h1>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="sticky top-0 bg-white z-20 border-b border-black/5">
        <div className="px-8 py-6">
          <div className="flex gap-3">
            {[
              { id: 'all', label: 'الكل', count: orders.length },
              { id: 'in-progress', label: 'نشطة', count: orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length },
              { id: 'completed', label: 'مكتملة', count: orders.filter(o => o.status === 'completed').length }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id as any)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E8E8E8]'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-8 py-12">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-[#F2F2F2] rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="text-6xl text-[#CCCCCC]">—</div>
            </div>
            <h3 className="text-3xl font-bold text-[#1A1A1A] mb-4">لا توجد حجوزات</h3>
            <p className="text-lg text-[#666666] font-light">لم تقم بأي حجوزات بعد</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order, index) => (
              <div
                key={order.id}
                className="bg-white border border-black/5 rounded-3xl overflow-hidden hover:border-black/10 transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`${getStatusColor(order.status)} px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase`}>
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      <h3 className="text-3xl font-bold text-[#1A1A1A] mb-2">
                        {getServiceName(order.serviceType)}
                      </h3>
                      <p className="text-[#666666] text-lg font-light">
                        {order.details || 'خدمة انتقال ومساعدة في السكن'}
                      </p>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-6 pb-8 border-b border-black/5 mb-8">
                    <div>
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">التاريخ</label>
                      <p className="text-xl font-medium text-[#1A1A1A]">{order.date}</p>
                    </div>
                    <div>
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">الوقت</label>
                      <p className="text-xl font-medium text-[#1A1A1A]">{order.time}</p>
                    </div>
                    <div>
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">الموقع</label>
                      <p className="text-xl font-medium text-[#1A1A1A]">{order.address}</p>
                    </div>
                    <div>
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">العمال</label>
                      <p className="text-xl font-medium text-[#1A1A1A]">{order.numberOfPeople}</p>
                    </div>
                  </div>

                  {/* Special Requests */}
                  {order.specialRequests && (
                    <div className="bg-[#F2F2F2] rounded-2xl p-6 mb-8">
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">ملاحظات خاصة</label>
                      <p className="text-[#1A1A1A] font-light leading-relaxed">{order.specialRequests}</p>
                    </div>
                  )}

                  {/* Price and Actions */}
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-[#666666] text-xs tracking-wider block mb-2">السعر الإجمالي</label>
                      <div className="text-4xl font-bold text-[#1A1A1A]">
                        {order.price} <span className="text-lg font-medium text-[#666666]">ر.س</span>
                      </div>
                    </div>
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full font-medium hover:bg-[#C9A860] transition-all inline-flex items-center gap-3"
                      >
                        <span>إعادة الطلب</span>
                        <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="px-8 pb-12">
          <div className="bg-[#F2F2F2] rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-8">الإحصائيات</h3>
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-5xl font-bold text-[#1A1A1A] mb-2">{orders.length}</div>
                <p className="text-[#666666] font-light">إجمالي الحجوزات</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#C9A860] mb-2">
                  {orders.filter(o => o.status === 'completed').length}
                </div>
                <p className="text-[#666666] font-light">مكتملة</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#1A1A1A] mb-2">
                  {orders.reduce((sum, order) => sum + order.price, 0).toLocaleString()}
                </div>
                <p className="text-[#666666] font-light">ريال سعودي</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}