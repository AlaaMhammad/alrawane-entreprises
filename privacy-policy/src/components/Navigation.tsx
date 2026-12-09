import { Home, Phone, Users, Calendar, User } from 'lucide-react';
import { UserType } from '../App';

interface NavigationProps {
  currentScreen: 'dashboard' | 'request-support' | 'technicians' | 'sessions' | 'profile';
  onNavigate: (screen: 'dashboard' | 'request-support' | 'technicians' | 'sessions' | 'profile') => void;
  userType: UserType;
}

export function Navigation({ currentScreen, onNavigate }: NavigationProps) {
  const navItems = [
    {
      id: 'dashboard' as const,
      icon: Home,
      label: 'الرئيسية'
    },
    {
      id: 'request-support' as const,
      icon: Phone,
      label: 'طلب دعم'
    },
    {
      id: 'technicians' as const,
      icon: Users,
      label: 'المختصين'
    },
    {
      id: 'sessions' as const,
      icon: Calendar,
      label: 'الجلسات'
    },
    {
      id: 'profile' as const,
      icon: User,
      label: 'الحساب'
    }
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[400px] px-4 z-50" dir="rtl">
      <div className="glass-effect rounded-3xl shadow-strong border border-white/20 p-2">
        <div className="flex items-center justify-around gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex-1 flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-[#C9DBBF] text-[#1E293B] shadow-medium scale-105'
                    : 'text-[#64748B] hover:bg-white/50'
                }`}
              >
                <Icon 
                  className={`w-6 h-6 ${isActive ? '' : ''}`} 
                  strokeWidth={isActive ? 2.5 : 2} 
                />
                
                {/* Active indicator */}
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-[#1E293B] mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Safety indicator */}
      <div className="mt-3 flex items-center justify-center gap-2 text-[#64748B] text-xs">
        <div className="w-2 h-2 rounded-full bg-[#C9DBBF] animate-pulse-soft" />
        <span className="font-medium">اتصال آمن ومشفر</span>
      </div>
    </nav>
  );
}