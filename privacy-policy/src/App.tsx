import { PrivacyPolicy } from './components/PrivacyPolicy';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-[#E8F4F8] relative overflow-hidden" dir="rtl">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9DBBF]/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#BFDBD7]/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#60A5FA]/10 rounded-full blur-3xl" />
      
      <PrivacyPolicy onBack={() => {}} />
    </div>
  );
}
