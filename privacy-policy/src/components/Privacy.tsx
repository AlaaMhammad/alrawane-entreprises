interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#afd68b] via-gray-50 to-[#667855] p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-[#afd68b] to-[#667855] rounded-lg p-4">
            <p className="text-sm text-gray-800">
              <strong>آخر تحديث:</strong> 27 فبراير 2026
            </p>
            <p className="text-sm text-white mt-2">
              نحن في HAROUN SERVICES GENERAUX نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>الاسم الكامل</li>
                <li>البريد الإلكتروني</li>
                <li>رقم الجوال</li>
                <li>العنوان لتقديم خدمات الصيانة</li>
                <li>الصورة الشخصية (اختياري)</li>
              </ul>
              
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. بيانات الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تفاصيل الخدمات المحجوزة (سباكة، كهرباء، نجارة، طلاء، تكييف، صيانة عامة)</li>
                <li>عدد الفنيين والساعات المطلوبة</li>
                <li>التاريخ والوقت المفضل</li>
                <li>متطلبات خاصة للخدمة</li>
                <li>سجل الحجوزات السابقة</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. بيانات الاستخدام:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>تاريخ ووقت استخدام التطبيق</li>
                <li>الصفحات والخدمات التي تتصفحها</li>
                <li>نوع الجهاز ونظام التشغيل</li>
                <li>عنوان IP</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. كيف نستخدم بياناتك</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تنفيذ وإدارة حجوزات خدمات الصيانة والإصلاحات</li>
              <li>التواصل معك بشأن حجوزاتك والتحديثات</li>
              <li>تحسين خدماتنا وتجربة المستخدم</li>
              <li>إرسال العروض الخاصة (يمكنك إلغاء الاشتراك في أي وقت)</li>
              <li>ضمان الأمان ومنع الاحتيال</li>
              <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. مشاركة البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>الفنيين المعتمدين:</strong> لتنفيذ خدمات الصيانة المحجوزة في منزلك</li>
              <li><strong>مقدمي الخدمات:</strong> مثل خدمات الدفع والنقل (عند الحاجة)</li>
              <li><strong>الجهات القانونية:</strong> عند الطلب القانوني أو لحماية حقوقنا</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              نتخذ إجراءات أمنية صارمة لحماية بياناتك:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>تشفير البيانات أثناء النقل والتخزين</li>
              <li>التخزين المحلي الآمن في جهازك (localStorage)</li>
              <li>وصول محدود للبيانات الشخصية</li>
              <li>مراجعة دورية لإجراءات الأمان</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>الوصول إلى بياناتك الشخصية وتحديثها</li>
              <li>حذف حسابك وجميع بياناتك</li>
              <li>سحب موافقتك على معالجة البيانات</li>
              <li>تقديم شكوى بشأن كيفية معالجة بياناتك</li>
              <li>إلغاء الاشتراك من الرسائل التسويقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. ملفات تعريف الارتباط (Cookies)</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم localStorage لحفظ تفضيلاتك وتسهيل تجربتك. يمكنك مسح هذه البيانات من خلال إعدادات المتصفح أو حذف حسابك من التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. الفنيون الشركاء</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نتعاون مع فنيين محترفين ومعتمدين لتقديم خدماتنا. جميع الفنيين ملتزمون بحماية خصوصيتك ولا يحق لهم استخدام بياناتك إلا لتنفيذ الخدمة المتفق عليها.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. الأطفال</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              خدماتنا موجهة للأشخاص الذين تبلغ أعمارهم 18 عاماً فما فوق. لا نجمع عمداً معلومات من الأطفال دون سن 18 عاماً.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. التغييرات على السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-[#afd68b] to-[#667855] border-2 border-[#667855] rounded-lg p-4">
              <p className="text-sm text-white"><strong>البريد الإلكتروني:</strong> privacy@haroun.services</p>
              <p className="text-sm text-white mt-1"><strong>الجوال:</strong> +966 555 888 999</p>
              <p className="text-sm text-white mt-1"><strong>الموقع:</strong> haroun.services</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              🔧 HAROUN SERVICES GENERAUX - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
