interface FloatingNavProps {
  currentScreen: string;
  onNavigate: (screen: 'home' | 'service' | 'history' | 'profile') => void;
}

export function FloatingNav({ currentScreen, onNavigate }: FloatingNavProps) {
  const isActive = (screen: string) => {
    if (screen === 'home') return currentScreen === 'home';
    if (screen === 'service') return currentScreen === 'service' || currentScreen === 'order';
    if (screen === 'history') return currentScreen === 'history';
    if (screen === 'profile') return ['profile', 'account-info', 'help', 'privacy', 'terms'].includes(currentScreen);
    return false;
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-lg rounded-full px-8 py-4 shadow-2xl border border-black/5 z-50">
      <div className="flex items-center gap-8">
        <button 
          onClick={() => onNavigate('home')}
          className={`text-sm font-medium transition-colors ${
            isActive('home') ? 'text-[#1A1A1A]' : 'text-[#666666] hover:text-[#1A1A1A]'
          }`}
        >
          الرئيسية
        </button>
        <button 
          onClick={() => onNavigate('service')}
          className={`text-sm font-medium transition-colors ${
            isActive('service') ? 'text-[#1A1A1A]' : 'text-[#666666] hover:text-[#1A1A1A]'
          }`}
        >
          الخدمات
        </button>
        <button 
          onClick={() => onNavigate('history')}
          className={`text-sm font-medium transition-colors ${
            isActive('history') ? 'text-[#1A1A1A]' : 'text-[#666666] hover:text-[#1A1A1A]'
          }`}
        >
          حجوزاتي
        </button>
        <button 
          onClick={() => onNavigate('profile')}
          className={`text-sm font-medium transition-colors ${
            isActive('profile') ? 'text-[#1A1A1A]' : 'text-[#666666] hover:text-[#1A1A1A]'
          }`}
        >
          الملف الشخصي
        </button>
      </div>
    </div>
  );
}