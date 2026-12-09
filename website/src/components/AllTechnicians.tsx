import { useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';

interface Technician {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  totalSessions: number;
  photoURL: string;
  isAvailable: boolean;
  nextAvailable?: string;
  supervisor?: string;
}

interface AllTechniciansProps {
  onBack: () => void;
  onRequestSession: (technicianId: number) => void;
}

const technicians: Technician[] = [
  {
    id: 1,
    name: 'سارة أحمد المطيري',
    specialty: 'أجهزة آيفون وآيباد',
    rating: 4.9,
    totalSessions: 324,
    photoURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    isAvailable: true,
    nextAvailable: 'اليوم 10:30 صباحاً',
    supervisor: 'د. محمد الأحمد'
  },
  {
    id: 3,
    name: 'نورة محمد العتيبي',
    specialty: 'تطبيقات وبرامج',
    rating: 5.0,
    totalSessions: 412,
    photoURL: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    isAvailable: true,
    nextAvailable: 'اليوم 12:30 مساءً',
    supervisor: 'د. أحمد الراشد'
  },
  {
    id: 4,
    name: 'فهد سعود القحطاني',
    specialty: 'شبكات واتصالات',
    rating: 4.7,
    totalSessions: 267,
    photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    isAvailable: false,
    nextAvailable: 'غداً 9:00 صباحاً',
    supervisor: 'د. سلطان الدوسري'
  },
  {
    id: 5,
    name: 'منى حسن الزهراني',
    specialty: 'أمن معلومات',
    rating: 4.9,
    totalSessions: 356,
    photoURL: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    isAvailable: true,
    nextAvailable: 'اليوم 2:00 مساءً',
    supervisor: 'د. عبدالعزيز المالك'
  },
  {
    id: 6,
    name: 'عبدالرحمن فيصل العمري',
    specialty: 'أجهزة أندرويد',
    rating: 4.6,
    totalSessions: 198,
    photoURL: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    isAvailable: true,
    nextAvailable: 'اليوم 3:30 مساءً',
    supervisor: 'د. ريم الحربي'
  }
];

export function AllTechnicians({ onBack, onRequestSession }: AllTechniciansProps) {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('الكل');

  const specialties = ['الكل', 'أجهزة آيفون وآيباد', 'تطبيقات وبرامج', 'شبكات واتصالات', 'أمن معلومات', 'أجهزة أندرويد'];

  const filteredTechnicians = selectedSpecialty === 'الكل'
    ? technicians
    : technicians.filter(tech => tech.specialty === selectedSpecialty);

  const cardColors = ['#BFDBD7', '#C9DBBF'];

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
        <h1 className="text-[#1E293B] text-3xl font-extrabold">جميع المختصين</h1>
      </div>

      {/* Specialty Filter */}
      <div className="mb-8 overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 pb-2">
          {specialties.map((specialty) => (
            <button
              key={specialty}
              onClick={() => setSelectedSpecialty(specialty)}
              className={`px-6 py-3 rounded-2xl font-bold text-base whitespace-nowrap transition-all ${
                selectedSpecialty === specialty
                  ? 'bg-[#1E293B] text-white shadow-medium'
                  : 'bg-white text-[#64748B] shadow-soft hover:shadow-medium'
              }`}
            >
              {specialty}
            </button>
          ))}
        </div>
      </div>

      {/* Technicians List */}
      <div className="space-y-4">
        {filteredTechnicians.map((tech, index) => (
          <div
            key={tech.id}
            style={{ backgroundColor: cardColors[index % 2] }}
            className="rounded-3xl p-6 shadow-soft flex items-center gap-4 relative overflow-hidden"
          >
            {/* Technician Photo */}
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-medium flex-shrink-0 bg-white/50">
              <img src={tech.photoURL} alt={tech.name} className="w-full h-full object-cover" />
            </div>

            {/* Info Section */}
            <div className="flex-1 min-w-0">
              <h3 className="text-[#1E293B] text-xl font-extrabold mb-1">{tech.name}</h3>
              <p className="text-[#64748B] text-sm mb-3">
                <span className="font-medium">المشرف:</span>{' '}
                <span className="text-[#94A3B8]">{tech.supervisor}</span>
              </p>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/70 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-[#1E293B]" strokeWidth={2} />
                </div>
                <span className="text-[#1E293B] text-base font-bold">{tech.nextAvailable}</span>
              </div>
            </div>

            {/* Vertical Consult Button */}
            <button
              onClick={() => onRequestSession(tech.id)}
              disabled={!tech.isAvailable}
              className={`h-32 px-5 rounded-3xl font-bold text-lg writing-mode-vertical-rl flex items-center justify-center transition-all ${
                tech.isAvailable
                  ? 'bg-[#1E293B] text-white shadow-medium hover:shadow-strong hover:scale-[0.98]'
                  : 'bg-[#94A3B8] text-white/70 cursor-not-allowed opacity-60'
              }`}
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              استشارة
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}