import { ArrowRight, Calendar, Clock, AlertCircle, User, FileText, Send, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Technician } from '../App';

interface BookingFormProps {
  onBack: () => void;
  onSubmit: (booking: BookingData) => void;
  technicians: Technician[];
  preSelectedTechnicianId?: string;
}

export interface BookingData {
  technicianId: string;
  problemType: string;
  date: string;
  time: string;
  description: string;
  priority: 'normal' | 'urgent';
}

const problemTypes = [
  { id: 'network', label: 'مشاكل الشبكة والإنترنت', icon: '🌐' },
  { id: 'system', label: 'مشاكل نظام التشغيل', icon: '💻' },
  { id: 'phone', label: 'مشاكل الهاتف الذكي', icon: '📱' },
  { id: 'software', label: 'مشاكل البرامج', icon: '⚙️' },
  { id: 'hardware', label: 'مشاكل الأجهزة', icon: '🔧' },
  { id: 'other', label: 'مشاكل أخرى', icon: '📋' }
];

export function BookingForm({ onBack, onSubmit, technicians, preSelectedTechnicianId }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingData>({
    technicianId: preSelectedTechnicianId || '',
    problemType: '',
    date: '',
    time: '',
    description: '',
    priority: 'normal'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingData, string>>>({});

  // Update technicianId when preSelectedTechnicianId changes
  useEffect(() => {
    if (preSelectedTechnicianId) {
      setFormData(prev => ({ ...prev, technicianId: preSelectedTechnicianId }));
    }
  }, [preSelectedTechnicianId]);

  const validateForm = () => {
    const newErrors: Partial<Record<keyof BookingData, string>> = {};

    if (!formData.technicianId) newErrors.technicianId = 'الرجاء اختيار المختص';
    if (!formData.problemType) newErrors.problemType = 'الرجاء اختيار نوع المشكلة';
    if (!formData.date) newErrors.date = 'الرجاء اختيار التاريخ';
    if (!formData.time) newErrors.time = 'الرجاء اختيار الوقت';
    if (!formData.description.trim()) newErrors.description = 'الرجاء وصف المشكلة';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const availableTechnicians = technicians.filter(t => t.isAvailable);
  const selectedTechnician = preSelectedTechnicianId 
    ? technicians.find(t => t.id === preSelectedTechnicianId) 
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-[#E8F4F8] px-6 pt-8 pb-32 relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9DBBF]/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#BFDBD7]/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#60A5FA]/10 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="w-12 h-12 rounded-2xl bg-white shadow-soft hover:shadow-medium transition-all flex items-center justify-center text-[#1E293B] hover:bg-[#60A5FA] hover:text-white"
        >
          <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
        <h1 className="text-3xl font-extrabold text-[#1E293B]">حجز جلسة جديدة</h1>
        <div className="w-12" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Priority Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#FBBF24]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#FBBF24]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-[#1E293B]">الأولوية</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, priority: 'normal' })}
              className={`p-4 rounded-2xl border-2 transition-all ${
                formData.priority === 'normal'
                  ? 'border-[#60A5FA] bg-[#60A5FA]/10'
                  : 'border-[#E2E8F0] bg-white hover:border-[#60A5FA]/50'
              }`}
            >
              <p className="font-bold text-[#1E293B]">عادية</p>
              <p className="text-sm text-[#64748B]">خلال 24 ساعة</p>
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, priority: 'urgent' })}
              className={`p-4 rounded-2xl border-2 transition-all ${
                formData.priority === 'urgent'
                  ? 'border-[#EF4444] bg-[#EF4444]/10'
                  : 'border-[#E2E8F0] bg-white hover:border-[#EF4444]/50'
              }`}
            >
              <p className="font-bold text-[#1E293B]">عاجلة</p>
              <p className="text-sm text-[#64748B]">في أقرب وقت</p>
            </button>
          </div>
        </div>

        {/* Technician Display/Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#60A5FA]/10 flex items-center justify-center">
              <User className="w-5 h-5 text-[#60A5FA]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-[#1E293B]">{selectedTechnician ? 'المختص المحدد' : 'اختيار المختص'}</h3>
          </div>

          {selectedTechnician ? (
            // Display selected technician (read-only)
            <div className="p-4 rounded-2xl border-2 border-[#60A5FA] bg-[#60A5FA]/10 flex items-center gap-4">
              <img
                src={selectedTechnician.photoURL}
                alt={selectedTechnician.name}
                className="w-14 h-14 rounded-2xl object-cover shadow-soft"
              />
              <div className="flex-1 text-right">
                <p className="font-bold text-[#1E293B]">{selectedTechnician.name}</p>
                <p className="text-sm text-[#64748B]">{selectedTechnician.specialtyLabel}</p>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-[#FBBF24]">{selectedTechnician.rating}</span>
                <span className="text-[#FBBF24]">⭐</span>
              </div>
            </div>
          ) : (
            // Allow selection if no pre-selected technician
            <>
              <div className="space-y-3">
                {availableTechnicians.length === 0 ? (
                  <p className="text-[#64748B] text-center py-4">لا يوجد مختصون متاحون حالياً</p>
                ) : (
                  availableTechnicians.map(tech => (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, technicianId: tech.id })}
                      className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        formData.technicianId === tech.id
                          ? 'border-[#60A5FA] bg-[#60A5FA]/10'
                          : 'border-[#E2E8F0] bg-white hover:border-[#60A5FA]/50'
                      }`}
                    >
                      <img
                        src={tech.photoURL}
                        alt={tech.name}
                        className="w-14 h-14 rounded-2xl object-cover shadow-soft"
                      />
                      <div className="flex-1 text-right">
                        <p className="font-bold text-[#1E293B]">{tech.name}</p>
                        <p className="text-sm text-[#64748B]">{tech.specialtyLabel}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-[#FBBF24]">{tech.rating}</span>
                        <span className="text-[#FBBF24]">⭐</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
              {errors.technicianId && (
                <p className="text-[#EF4444] text-sm mt-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {errors.technicianId}
                </p>
              )}
            </>
          )}
        </div>

        {/* Problem Type Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#C9DBBF]/30 flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#1E293B]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-[#1E293B]">نوع المشكلة</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {problemTypes.map(problem => (
              <button
                key={problem.id}
                type="button"
                onClick={() => setFormData({ ...formData, problemType: problem.id })}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  formData.problemType === problem.id
                    ? 'border-[#C9DBBF] bg-[#C9DBBF]/20'
                    : 'border-[#E2E8F0] bg-white hover:border-[#C9DBBF]/50'
                }`}
              >
                <div className="text-2xl mb-2">{problem.icon}</div>
                <p className="text-sm font-bold text-[#1E293B]">{problem.label}</p>
              </button>
            ))}
          </div>
          {errors.problemType && (
            <p className="text-[#EF4444] text-sm mt-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {errors.problemType}
            </p>
          )}
        </div>

        {/* Date & Time Selection */}
        <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#BFDBD7]/30 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#1E293B]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-[#1E293B]">التاريخ والوقت</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-bold text-[#64748B] mb-2">التاريخ</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all"
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.date && (
                <p className="text-[#EF4444] text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.date}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-bold text-[#64748B] mb-2">الوقت</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all"
              />
              {errors.time && (
                <p className="text-[#EF4444] text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.time}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-3xl p-6 shadow-soft border border-[#E2E8F0]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-[#60A5FA]/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#60A5FA]" strokeWidth={2.5} />
            </div>
            <h3 className="font-bold text-[#1E293B]">وصف المشكلة</h3>
          </div>

          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="اشرح المشكلة التي تواجهها بالتفصيل..."
            rows={5}
            className="w-full p-4 rounded-2xl border-2 border-[#E2E8F0] focus:border-[#60A5FA] focus:outline-none transition-all resize-none"
          />
          {errors.description && (
            <p className="text-[#EF4444] text-sm mt-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {errors.description}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#C9DBBF] to-[#BFDBD7] text-[#1E293B] rounded-3xl p-6 shadow-strong hover:shadow-medium hover:scale-[0.98] transition-all font-bold flex items-center justify-center gap-3 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative z-10">إرسال طلب الحجز</span>
          <Send className="w-6 h-6 relative z-10" strokeWidth={2.5} />
        </button>
      </form>
    </div>
  );
}
