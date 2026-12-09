import { Session } from '../App';
import { ArrowRight, Clock, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

interface SessionsHistoryProps {
  sessions: Session[];
  onBack: () => void;
}

export function SessionsHistory({ sessions, onBack }: SessionsHistoryProps) {
  const scheduledSessions = sessions.filter(s => s.status === 'scheduled');
  const completedSessions = sessions.filter(s => s.status === 'completed');
  const inProgressSessions = sessions.filter(s => s.status === 'in-progress');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled': return <Clock className="w-5 h-5 text-[#60A5FA]" strokeWidth={2} />;
      case 'in-progress': return <AlertCircle className="w-5 h-5 text-[#FBBF24]" strokeWidth={2} />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-[#C9DBBF]" strokeWidth={2} />;
      default: return null;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'scheduled': return 'مجدولة';
      case 'in-progress': return 'جارية';
      case 'completed': return 'مكتملة';
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-[#60A5FA]/10 text-[#60A5FA]';
      case 'in-progress': return 'bg-[#FBBF24]/10 text-[#FBBF24]';
      case 'completed': return 'bg-[#C9DBBF]/20 text-[#1E293B]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen px-6 pt-8 pb-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center hover:shadow-medium transition-all"
        >
          <ArrowRight className="w-6 h-6 text-[#1E293B]" strokeWidth={2} />
        </button>
        <div className="flex-1">
          <h1 className="text-[#1E293B] text-3xl font-extrabold">سجل الجلسات</h1>
          <p className="text-[#64748B] text-base">{sessions.length} جلسة إجمالي</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#60A5FA]/20">
          <p className="text-3xl font-extrabold text-[#60A5FA] mb-1">{scheduledSessions.length}</p>
          <p className="text-[#64748B] text-xs font-medium">مجدولة</p>
        </div>
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#FBBF24]/20">
          <p className="text-3xl font-extrabold text-[#FBBF24] mb-1">{inProgressSessions.length}</p>
          <p className="text-[#64748B] text-xs font-medium">جارية</p>
        </div>
        <div className="neuro-soft rounded-2xl p-4 text-center border border-[#C9DBBF]/20">
          <p className="text-3xl font-extrabold text-[#1E293B] mb-1">{completedSessions.length}</p>
          <p className="text-[#64748B] text-xs font-medium">مكتملة</p>
        </div>
      </div>

      {/* Scheduled Sessions */}
      {scheduledSessions.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-[#60A5FA]" strokeWidth={2} />
            <h2 className="text-[#1E293B] text-2xl font-bold">الجلسات المجدولة</h2>
          </div>

          <div className="space-y-3">
            {scheduledSessions.map((session) => (
              <div
                key={session.id}
                className="bg-white rounded-3xl p-6 shadow-soft border-2 border-[#60A5FA]/20 hover:shadow-medium transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={session.technicianPhoto}
                    alt={session.technicianName}
                    className="w-16 h-16 rounded-2xl object-cover shadow-soft"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-[#1E293B] text-lg font-bold mb-1">{session.technicianName}</h3>
                        <p className="text-[#64748B] text-sm">مختص تقني</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(session.status)}`}>
                        {getStatusLabel(session.status)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] rounded-2xl p-4 mb-4">
                  <p className="text-[#1E293B] font-bold text-base mb-2">{session.issue}</p>
                  <div className="flex items-center gap-4 text-[#64748B] text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" strokeWidth={2} />
                      <span>{session.date} - {session.time}</span>
                    </div>
                    <span>•</span>
                    <span>{session.duration}</span>
                  </div>
                </div>

                <button className="w-full bg-[#C9DBBF] text-[#1E293B] rounded-2xl py-4 font-bold hover:shadow-medium transition-all">
                  الانضمام للجلسة
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Sessions */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle className="w-6 h-6 text-[#C9DBBF]" strokeWidth={2} />
          <h2 className="text-[#1E293B] text-2xl font-bold">الجلسات المكتملة</h2>
        </div>

        {completedSessions.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 shadow-soft border border-[#E2E8F0] text-center">
            <div className="w-20 h-20 bg-[#F1F5F9] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-[#64748B]" strokeWidth={2} />
            </div>
            <h3 className="text-[#1E293B] text-xl font-bold mb-2">لا توجد جلسات مكتملة</h3>
            <p className="text-[#64748B] text-base">ستظهر جلساتك المكتملة هنا</p>
          </div>
        ) : (
          <div className="space-y-3">
            {completedSessions.map((session) => (
              <div
                key={session.id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 border border-[#E2E8F0] hover:bg-white hover:shadow-soft transition-all"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={session.technicianPhoto}
                    alt={session.technicianName}
                    className="w-14 h-14 rounded-xl object-cover shadow-soft"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-[#1E293B] font-bold text-base mb-1">{session.issue}</h4>
                        <p className="text-[#64748B] text-sm mb-2">مع {session.technicianName}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-[#C9DBBF]" strokeWidth={2} />
                    </div>
                    
                    <div className="flex items-center gap-3 text-[#64748B] text-xs">
                      <span>{session.date}</span>
                      <span>•</span>
                      <span>{session.time}</span>
                      <span>•</span>
                      <span>{session.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Card */}
      <div className="mt-8 glass-effect rounded-3xl p-6 border border-[#E2E8F0]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-[#C9DBBF] rounded-2xl flex items-center justify-center">
            <span className="text-2xl">📊</span>
          </div>
          <div>
            <h3 className="text-[#1E293B] text-lg font-bold">ملخص الجلسات</h3>
            <p className="text-[#64748B] text-sm">إحصائياتك الشهرية</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/50 rounded-xl p-4">
            <p className="text-[#64748B] text-xs mb-1">معدل الحضور</p>
            <p className="text-[#1E293B] text-2xl font-extrabold">100%</p>
          </div>
          <div className="bg-white/50 rounded-xl p-4">
            <p className="text-[#64748B] text-xs mb-1">متوسط المدة</p>
            <p className="text-[#1E293B] text-2xl font-extrabold">35د</p>
          </div>
        </div>
      </div>
    </div>
  );
}