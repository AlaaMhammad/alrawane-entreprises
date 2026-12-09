import { User, Session, Technician } from '../App';
import { Clock, CheckCircle, AlertCircle, Phone, ArrowLeft, Star } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';

interface DashboardProps {
  user: User;
  sessions: Session[];
  technicians: Technician[];
  onRequestHelp: () => void;
  onViewProfile: () => void;
  onViewAllTechnicians: () => void;
}

export function Dashboard({ user, sessions, technicians, onRequestHelp, onViewProfile, onViewAllTechnicians }: DashboardProps) {
  const todaySessions = sessions.filter(s => s.date === 'اليوم');
  const availableTechnicians = technicians.filter(t => t.isAvailable);

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'low': return 'bg-green-100 text-green-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />;
      case 'in-progress': return <AlertCircle className="w-5 h-5 text-[#FBBF24]" strokeWidth={2} />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-[#C9DBBF]" strokeWidth={2} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen px-6 pt-8 pb-6 animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-xl shadow-soft flex items-center justify-center p-2">
              <img src={logo} alt="ALRAWANE" className="w-full h-full object-contain" />
            </div>
            <div>
              <p className="text-[#64748B] text-base mb-1">مساء الخير،</p>
              <h1 className="text-[#1E293B] text-3xl font-extrabold">{user.name}</h1>
            </div>
          </div>
          <button
            onClick={onViewProfile}
            className="w-32 h-32 rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-all border-4 border-white ring-2 ring-[#60A5FA]/20"
          >
            <img 
              src={user.photoURL} 
              alt={user.name} 
              className="w-full h-full object-cover scale-110" 
              style={{ imageRendering: 'crisp-edges' }}
            />
          </button>
        </div>

        {/* Brand signature wave element */}
        <div className="w-full h-1 bg-gradient-to-l from-[#C9DBBF] via-[#BFDBD7] to-transparent rounded-full" />
      </div>

      {/* Emergency Request Help Button */}
      <button
        onClick={onRequestHelp}
        className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-3xl p-8 shadow-strong hover:shadow-medium hover:scale-[0.98] transition-all mb-8 relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative z-10 flex items-center justify-center gap-4">
          <div className="text-right flex-1">
            <p className="text-2xl font-extrabold mb-1">اطلب مساعدة فورية</p>
            <p className="text-[#1E293B]/80 text-base font-normal">تواصل مع مختص تقني الآن</p>
          </div>
          <div className="w-14 h-14 bg-white/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Phone className="w-7 h-7" strokeWidth={2.5} />
          </div>
        </div>
      </button>



      {/* Today's Schedule */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#1E293B] text-2xl font-bold">جدول اليوم</h2>
          <span className="text-[#64748B] text-base">{todaySessions.length} جلسة</span>
        </div>

        <div className="space-y-3">
          {todaySessions.map((session) => (
            <div
              key={session.id}
              className="bg-white rounded-2xl p-5 shadow-soft border border-[#E2E8F0] hover:shadow-medium transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {getStatusIcon(session.status)}
                  <div>
                    <p className="text-[#1E293B] font-bold text-lg">{session.time}</p>
                    <p className="text-[#64748B] text-sm">{session.duration}</p>
                  </div>
                </div>
                {session.priority && (
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(session.priority)}`}>
                    {session.priority === 'high' ? 'عالية' : session.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                  </span>
                )}
              </div>
              
              <p className="text-[#1E293B] text-base mb-2 font-medium">{session.issue}</p>
              <p className="text-[#64748B] text-sm">مع {session.technicianName}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-[#1E293B] text-2xl font-bold mb-4">الجلسات الأخيرة</h2>
        
        <div className="space-y-3">
          {sessions.filter(s => s.status === 'completed').slice(0, 2).map((session) => (
            <div
              key={session.id}
              className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border border-[#E2E8F0]"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#C9DBBF] flex-shrink-0 mt-1" strokeWidth={2} />
                <div className="flex-1">
                  <p className="text-[#1E293B] font-semibold text-base mb-1">{session.issue}</p>
                  <p className="text-[#64748B] text-sm">
                    {session.date} في {session.time} • {session.technicianName}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#C9DBBF]/20">
          <p className="text-3xl font-extrabold text-[#60A5FA] mb-1">12</p>
          <p className="text-[#64748B] text-xs font-medium">جميع الجلسات</p>
        </div>
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#C9DBBF]/20">
          <p className="text-3xl font-extrabold text-[#C9DBBF] mb-1">98%</p>
          <p className="text-[#64748B] text-xs font-medium">رضا العملاء</p>
        </div>
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#BFDBD7]/20">
          <p className="text-3xl font-extrabold text-[#BFDBD7] mb-1">24/7</p>
          <p className="text-[#64748B] text-xs font-medium">دعم متواصل</p>
        </div>
      </div>
    </div>
  );
}