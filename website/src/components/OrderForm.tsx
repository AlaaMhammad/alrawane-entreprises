import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { ArrowLeft, Check } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'plumbing' ? 'نقل الأثاث والعفش' : 
    serviceType === 'electrical' ? 'التعبئة والتغليف' : 
    serviceType === 'carpentry' ? 'فك وتركيب الأثاث' :
    serviceType === 'painting' ? 'التنظيف قبل/بعد الانتقال' :
    serviceType === 'ac-cooling' ? 'التخزين المؤقت' :
    'استشارات العقارات';

  const durations = 
    serviceType === 'plumbing' ? ['2', '4', '6'] :
    serviceType === 'electrical' ? ['2', '3', '4'] :
    serviceType === 'carpentry' ? ['2', '3', '5'] :
    serviceType === 'painting' ? ['3', '5', '6'] :
    serviceType === 'ac-cooling' ? ['1', '3', '7'] :
    ['1', '2', '3'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'plumbing') basePrice = 200;
    else if (serviceType === 'electrical') basePrice = 150;
    else if (serviceType === 'carpentry') basePrice = 180;
    else if (serviceType === 'painting') basePrice = 160;
    else if (serviceType === 'ac-cooling') basePrice = 120;
    else if (serviceType === 'general-maintenance') basePrice = 250;
    
    const hours = parseInt(formData.duration);
    const subtotal = basePrice * hours * formData.numberOfPeople;
    const tax = subtotal * 0.15;
    const totalPrice = subtotal + tax;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.duration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.duration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address || formData.pickupLocation,
      pickupLocation: formData.pickupLocation,
      details: formData.details,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.duration,
      specialRequests: formData.notes,
      price: formData.price
    });
  };

  const isStep1Valid = formData.date && formData.time && formData.pickupLocation;
  const isStep2Valid = formData.duration && formData.numberOfPeople > 0;

  return (
    <div className="min-h-screen bg-white pb-32" dir="rtl">
      {/* Progress Header */}
      <div className="border-b border-black/5 sticky top-0 bg-white z-20">
        <div className="px-8 py-8">
          <button 
            onClick={onCancel}
            className="text-[#666666] text-sm mb-8 hover:text-[#1A1A1A] transition-colors"
          >
            ← العودة
          </button>
          
          <div className="mb-8">
            <label className="text-[#666666] text-xs tracking-wider block mb-2">
              الخطوة {currentStep} من 3
            </label>
            <h1 className="text-4xl font-bold text-[#1A1A1A]">{serviceName}</h1>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-1 flex-1 rounded-full transition-all ${
                  currentStep >= step ? 'bg-[#1A1A1A]' : 'bg-[#F2F2F2]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-8 py-12">
        {currentStep === 1 && (
          <div className="max-w-2xl space-y-12 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12">متى تريد الخدمة؟</h2>
              
              <div className="space-y-8">
                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-4">التاريخ</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-0 py-6 text-2xl font-medium text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-4">الوقت</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-0 py-6 text-2xl font-medium text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent appearance-none"
                    required
                  >
                    <option value="">اختر الوقت</option>
                    <option value="08:00">8:00 صباحاً</option>
                    <option value="09:00">9:00 صباحاً</option>
                    <option value="10:00">10:00 صباحاً</option>
                    <option value="11:00">11:00 صباحاً</option>
                    <option value="14:00">2:00 مساءً</option>
                    <option value="15:00">3:00 مساءً</option>
                    <option value="16:00">4:00 مساءً</option>
                    <option value="17:00">5:00 مساءً</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-4">العنوان</label>
                  <input
                    type="text"
                    value={formData.pickupLocation}
                    onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                    placeholder="أدخل العنوان الكامل"
                    className="w-full px-0 py-6 text-2xl font-medium text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent placeholder:text-[#CCCCCC]"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="max-w-2xl space-y-12 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12">تفاصيل الخدمة</h2>
              
              <div className="space-y-12">
                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-6">المدة (بالساعات)</label>
                  <div className="grid grid-cols-3 gap-4">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`py-8 rounded-3xl text-2xl font-semibold transition-all ${
                          formData.duration === duration
                            ? 'bg-[#1A1A1A] text-white'
                            : 'bg-[#F2F2F2] text-[#666666] hover:bg-[#E8E8E8]'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-6">عدد العمال</label>
                  <div className="flex items-center justify-center gap-8">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                      className="w-16 h-16 rounded-full bg-[#F2F2F2] text-[#1A1A1A] text-2xl hover:bg-[#E8E8E8] transition-all"
                    >
                      −
                    </button>
                    <span className="text-6xl font-bold text-[#1A1A1A] min-w-[100px] text-center">
                      {formData.numberOfPeople}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
                      className="w-16 h-16 rounded-full bg-[#F2F2F2] text-[#1A1A1A] text-2xl hover:bg-[#E8E8E8] transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-4">التفاصيل</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="أخبرنا بالمزيد عن احتياجاتك..."
                    rows={4}
                    className="w-full px-0 py-6 text-xl text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent resize-none placeholder:text-[#CCCCCC] font-light"
                  />
                </div>

                <div>
                  <label className="text-[#666666] text-xs tracking-wider block mb-4">ملاحظات إضافية</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="أي طلبات خاصة؟ (اختياري)"
                    rows={3}
                    className="w-full px-0 py-6 text-xl text-[#1A1A1A] border-b-2 border-[#F2F2F2] focus:border-[#1A1A1A] focus:outline-none transition-colors bg-transparent resize-none placeholder:text-[#CCCCCC] font-light"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="max-w-2xl space-y-12 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-[#1A1A1A] mb-12">مراجعة الطلب</h2>
              
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8 pb-8 border-b border-black/5">
                  <div>
                    <label className="text-[#666666] text-xs tracking-wider block mb-2">التاريخ</label>
                    <p className="text-xl font-medium text-[#1A1A1A]">{formData.date}</p>
                  </div>
                  <div>
                    <label className="text-[#666666] text-xs tracking-wider block mb-2">الوقت</label>
                    <p className="text-xl font-medium text-[#1A1A1A]">{formData.time}</p>
                  </div>
                </div>

                <div className="pb-8 border-b border-black/5">
                  <label className="text-[#666666] text-xs tracking-wider block mb-2">العنوان</label>
                  <p className="text-xl font-medium text-[#1A1A1A]">{formData.pickupLocation}</p>
                </div>

                <div className="grid grid-cols-2 gap-8 pb-8 border-b border-black/5">
                  <div>
                    <label className="text-[#666666] text-xs tracking-wider block mb-2">المدة</label>
                    <p className="text-xl font-medium text-[#1A1A1A]">{formData.duration} ساعة</p>
                  </div>
                  <div>
                    <label className="text-[#666666] text-xs tracking-wider block mb-2">العمال</label>
                    <p className="text-xl font-medium text-[#1A1A1A]">{formData.numberOfPeople}</p>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="bg-[#F2F2F2] rounded-3xl p-10 space-y-6">
                  <div className="flex items-center justify-between text-[#666666]">
                    <span>المبلغ الأساسي</span>
                    <span className="text-xl">{Math.round(formData.price / 1.15)} ر.س</span>
                  </div>
                  <div className="flex items-center justify-between text-[#666666]">
                    <span>ضريبة القيمة المضافة (15%)</span>
                    <span className="text-xl">{Math.round(formData.price - (formData.price / 1.15))} ر.س</span>
                  </div>
                  <div className="pt-6 border-t-2 border-[#1A1A1A] flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#1A1A1A]">المجموع</span>
                    <span className="text-4xl font-bold text-[#1A1A1A]">{formData.price} ر.س</span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-[#C9A860]/10 rounded-3xl p-8 border border-[#C9A860]/20">
                  <label className="text-[#666666] text-xs tracking-wider block mb-3">طريقة الدفع</label>
                  <p className="text-xl font-medium text-[#1A1A1A]">الدفع نقداً عند الاستلام</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-black/5 p-8 z-20">
          <div className="max-w-2xl mx-auto flex items-center gap-4">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-8 py-4 rounded-full border-2 border-[#1A1A1A] text-[#1A1A1A] font-medium hover:bg-[#F2F2F2] transition-all"
              >
                السابق
              </button>
            )}
            
            {currentStep < 3 ? (
              <button
                type="button"
                onClick={() => {
                  if (currentStep === 1 && isStep1Valid) setCurrentStep(2);
                  if (currentStep === 2 && isStep2Valid) setCurrentStep(3);
                }}
                disabled={currentStep === 1 ? !isStep1Valid : !isStep2Valid}
                className="flex-1 px-8 py-4 rounded-full bg-[#1A1A1A] text-white font-medium hover:bg-[#C9A860] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                <span>التالي</span>
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            ) : (
              <button
                type="submit"
                className="flex-1 px-8 py-4 rounded-full bg-[#C9A860] text-white font-medium hover:bg-[#1A1A1A] transition-all flex items-center justify-center gap-3"
              >
                <Check className="w-5 h-5" strokeWidth={2} />
                <span>تأكيد الحجز</span>
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
