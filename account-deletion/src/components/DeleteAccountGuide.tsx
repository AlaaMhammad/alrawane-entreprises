import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/e5d725ed960aab2c136fcf680dc6cd177510e0c6.png";
import step2Image from "figma:asset/019551d99d93a92f3ca3ce72c75b630580dd300e.png";
import step3Image from "figma:asset/7998c0eb0bacc9cfe4341e48d8b31f2909c33be1.png";
import logoImage from "figma:asset/aafd7f18605d49aadb4f960c98ae8c022f1b565b.png";

export function DeleteAccountGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "اضغط على أيقونة الحساب",
      description: "في أسفل التطبيق، اضغط على أيقونة الحساب (أيقونة المستخدم في أقصى اليسار من شريط التنقل السفلي البنفسجي) للوصول إلى صفحة الملف الشخصي والإعدادات.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "ابحث عن زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الإعدادات، ثم اضغط على زر "حذف الحساب" باللون الأحمر الداكن مع أيقونة سلة المهملات في أسفل الصفحة.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "تأكيد حذف الحساب",
      description: 'ستظهر نافذة منبثقة لتأكيد الحذف. اقرأ التحذير ثم اضغط على زر "حذف الحساب" الأحمر لإتمام العملية، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #0a0012 0%, #1a0a2e 50%, #2d1b4e 100%)' }}>
      {/* Header */}
      <div className="text-white py-16 px-4" style={{ background: 'linear-gradient(135deg, #2d1b4e 0%, #3d2b5e 30%, #4d3b6e 50%, #5d4b8e 70%, #7d5bae 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="SABLE DOR Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1">SABLE DOR</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="p-6 rounded-3xl mb-12 flex gap-4" style={{ background: 'linear-gradient(to right, #2a0a1f, #3d0f28)', borderRight: '4px solid #d32f2f' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#ff4757' }} />
          <div>
            <h3 className="text-lg mb-2" style={{ color: '#ff6b81' }}>تحذير هام</h3>
            <p style={{ color: '#ffa8b4' }}>
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من SABLE DOR.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-shadow" style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b4e 100%)', border: '2px solid #5d4b8e' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #5d4b8e, #7d5bae)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10" style={{ color: '#7d5bae' }} />
                    </div>
                    <h3 className="text-3xl text-white mb-4">{step.title}</h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="rounded-3xl p-4 shadow-inner" style={{ background: 'linear-gradient(135deg, #0a0012, #1a0a2e)' }}>
                        <img
                          src={step.image} 
                          alt={`الخطوة ${step.number}`}
                          className="w-full h-auto rounded-2xl shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div className="flex justify-center my-8">
                  <ArrowDown className="w-10 h-10 animate-bounce" style={{ color: '#7d5bae' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}