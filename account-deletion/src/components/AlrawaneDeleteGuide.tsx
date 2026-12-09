import { User, FileText, CheckCircle, AlertTriangle, ArrowDown } from "lucide-react";
import step1Image from "figma:asset/19781b01322482d943032149dd4760823ba73500.png";
import step2Image from "figma:asset/f6243b53334ec7db7b1c89df9c2e7bad4595b09f.png";
import step3Image from "figma:asset/ee0612b31f9d4223274abb3abd4056f9483d329c.png";
import logoImage from "figma:asset/dfe56f5f05bdd87fea055205d59842f069a5d278.png";

export function AlrawaneDeleteGuide() {
  const steps = [
    {
      number: 1,
      icon: User,
      title: "افتح الحساب الشخصي",
      description: "في أسفل التطبيق، اضغط على أيقونة الحساب الشخصي (الأيقونة الخضراء في أقصى اليسار من شريط التنقل السفلي) للوصول إلى صفحة الملف الشخصي.",
      image: step1Image
    },
    {
      number: 2,
      icon: FileText,
      title: "اضغط على زر حذف الحساب",
      description: 'قم بالتمرير للأسفل في صفحة الإعدادات حتى تجد زر "حذف الحساب" باللون الأحمر الفاتح مع أيقونة سلة المهملات، ثم اضغط عليه.',
      image: step2Image
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "أكد عملية الحذف",
      description: 'ستظهر نافذة تأكيد تحذيرية. اقرأ التحذير بعناية، ثم اضغط على زر "نعم، احذف حسابي" الأحمر لإتمام الحذف النهائي، أو "إلغاء" للعودة.',
      image: step3Image
    }
  ];

  return (
    <div className="min-h-screen" dir="rtl" style={{ background: 'linear-gradient(135deg, #f8faf9 0%, #e8f0ed 50%, #dfe9e5 100%)' }}>
      {/* Header */}
      <div className="text-gray-800 py-16 px-4" style={{ background: 'linear-gradient(135deg, #9fb8a8 0%, #b5cbbf 30%, #c5d9cf 50%, #d5e5dc 70%, #e5f1ea 100%)' }}>
        <div className="max-w-6xl mx-auto text-center">
          <img
            src={logoImage} 
            alt="ALRAWANE ENTREPRISES Logo" 
            className="w-64 h-64 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h1 className="text-4xl mb-2 font-bold">حذف الحساب على التطبيق</h1>
          <h2 className="text-3xl mb-1 font-semibold">ALRAWANE ENTREPRISES</h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Warning Banner */}
        <div className="bg-red-50 p-6 rounded-3xl mb-12 flex gap-4" style={{ borderRight: '4px solid #dc2626' }}>
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1 text-red-600" />
          <div>
            <h3 className="text-lg mb-2 font-semibold text-red-700">تحذير هام</h3>
            <p className="text-red-600">
              حذف حسابك إجراء نهائي ولا يمكن التراجع عنه. سيتم حذف جميع بياناتك ومعلوماتك الشخصية بشكل نهائي من ALRAWANE ENTREPRISES.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.number}>
              <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-shadow" style={{ border: '2px solid #9fb8a8' }}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Content Side */}
                  <div className="order-2 md:order-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 text-white rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #9fb8a8, #7ba591)' }}>
                        {step.number}
                      </div>
                      <step.icon className="w-10 h-10 text-[#9fb8a8]" />
                    </div>
                    <h3 className="text-3xl text-gray-800 mb-4 font-semibold">{step.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Image Side */}
                  <div className="order-1 md:order-2">
                    <div className="relative">
                      <div className="bg-gray-100 rounded-3xl p-4 shadow-inner">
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
                  <ArrowDown className="w-10 h-10 animate-bounce text-[#9fb8a8]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
