import { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, Phone, MessageSquare, Volume2 } from 'lucide-react';

interface LiveSupportProps {
  onEndCall: () => void;
  technicianName: string;
  technicianPhoto: string;
}

export function LiveSupport({ onEndCall, technicianName, technicianPhoto }: LiveSupportProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState('02:34');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E293B] to-[#334155] px-6 pt-8 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
          <p className="text-white text-sm font-bold">جلسة مباشرة</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-[#C9DBBF] animate-pulse-soft" />
          <div>
            <p className="text-white/70 text-sm text-right">متصل</p>
            <p className="text-white font-bold text-lg">{callDuration}</p>
          </div>
        </div>
      </div>

      {/* Video Display Area */}
      <div className="relative rounded-3xl overflow-hidden mb-6 shadow-strong" style={{ height: '420px' }}>
        {/* Main video feed placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#60A5FA]/20 to-[#3B82F6]/20 backdrop-blur-xl">
          <img 
            src={technicianPhoto}
            alt={technicianName}
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        {/* Video overlay UI */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/30 mx-auto mb-4 overflow-hidden shadow-strong">
              <img 
                src={technicianPhoto}
                alt={technicianName}
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-white text-2xl font-extrabold mb-2">{technicianName}</h2>
            <p className="text-white/80 text-lg">مختص دعم تقني</p>
          </div>
        </div>

        {/* Small self-view */}
        <div className="absolute top-4 left-4 w-24 h-32 rounded-2xl bg-[#1E293B] border-2 border-white/20 overflow-hidden shadow-medium">
          {isVideoOff ? (
            <div className="w-full h-full flex items-center justify-center">
              <VideoOff className="w-8 h-8 text-white/50" strokeWidth={2} />
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#60A5FA]/30 to-[#3B82F6]/30" />
          )}
        </div>

        {/* Connection quality indicator */}
        <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-[#C9DBBF] rounded-full" />
            <div className="w-1 h-4 bg-[#C9DBBF] rounded-full" />
            <div className="w-1 h-5 bg-[#C9DBBF] rounded-full" />
            <div className="w-1 h-4 bg-white/30 rounded-full" />
          </div>
          <p className="text-white text-sm font-bold">ممتازة</p>
        </div>
      </div>

      {/* Technician Info Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-6 border border-white/20">
        <p className="text-white/70 text-sm mb-2">المشكلة الحالية</p>
        <p className="text-white text-lg font-bold">إعداد الطابعة الجديدة</p>
      </div>

      {/* Large Control Buttons - Elderly Friendly */}
      <div className="space-y-4 mb-6">
        {/* Mute Button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`w-full rounded-2xl p-6 flex items-center justify-between transition-all shadow-medium ${
            isMuted 
              ? 'bg-[#EF4444] text-white' 
              : 'bg-white text-[#1E293B]'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
              isMuted ? 'bg-white/20' : 'bg-[#F1F5F9]'
            }`}>
              {isMuted ? (
                <MicOff className="w-7 h-7" strokeWidth={2.5} />
              ) : (
                <Mic className="w-7 h-7" strokeWidth={2.5} />
              )}
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold">{isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}</p>
              <p className={`text-sm ${isMuted ? 'text-white/80' : 'text-[#64748B]'}`}>
                {isMuted ? 'الميكروفون مغلق' : 'الميكروفون مفتوح'}
              </p>
            </div>
          </div>
        </button>

        {/* Video Button */}
        <button
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`w-full rounded-2xl p-6 flex items-center justify-between transition-all shadow-medium ${
            isVideoOff 
              ? 'bg-[#EF4444] text-white' 
              : 'bg-white text-[#1E293B]'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
              isVideoOff ? 'bg-white/20' : 'bg-[#F1F5F9]'
            }`}>
              {isVideoOff ? (
                <VideoOff className="w-7 h-7" strokeWidth={2.5} />
              ) : (
                <Video className="w-7 h-7" strokeWidth={2.5} />
              )}
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold">{isVideoOff ? 'تشغيل الكاميرا' : 'إيقاف الكاميرا'}</p>
              <p className={`text-sm ${isVideoOff ? 'text-white/80' : 'text-[#64748B]'}`}>
                {isVideoOff ? 'الكاميرا مغلقة' : 'الكاميرا مفتوحة'}
              </p>
            </div>
          </div>
        </button>

        {/* Volume Button */}
        <button
          className="w-full bg-white rounded-2xl p-6 flex items-center justify-between transition-all shadow-medium hover:shadow-soft"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#F1F5F9] rounded-xl flex items-center justify-center">
              <Volume2 className="w-7 h-7 text-[#1E293B]" strokeWidth={2.5} />
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold text-[#1E293B]">الصوت</p>
              <p className="text-sm text-[#64748B]">ضبط مستوى الصوت</p>
            </div>
          </div>
        </button>

        {/* Chat Button */}
        <button
          className="w-full bg-gradient-to-r from-[#C9DBBF] to-[#BFDBD7] text-[#1E293B] rounded-2xl p-6 flex items-center justify-between transition-all shadow-medium hover:shadow-soft"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/40 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-7 h-7" strokeWidth={2.5} />
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold">إرسال رسالة</p>
              <p className="text-sm opacity-80">محادثة مع المختص</p>
            </div>
          </div>
        </button>
      </div>

      {/* End Call Button - Prominent */}
      <button
        onClick={onEndCall}
        className="w-full bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-full py-7 flex items-center justify-center gap-4 transition-all shadow-strong hover:shadow-medium mb-4"
      >
        <p className="text-2xl font-extrabold">إنهاء المكالمة</p>
        <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
          <Phone className="w-7 h-7 rotate-135" strokeWidth={2.5} />
        </div>
      </button>

      {/* Safety Note */}
      <div className="bg-[#C9DBBF]/20 backdrop-blur-sm rounded-2xl p-4 border border-[#C9DBBF]/30">
        <p className="text-[#C9DBBF] text-center text-sm font-bold">
          جلستك آمنة ومشفرة بالكامل
        </p>
      </div>
    </div>
  );
}
