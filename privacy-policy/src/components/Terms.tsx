interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#afd68b] via-gray-50 to-[#667855] p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">شروط الاستخدام</h2>
      </div>

      <div className="bg-white/40 backdrop-blur-sm rounded-lg p-6">
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-[#afd68b] to-[#667855] rounded-lg p-4">
            <p className="text-sm text-gray-800">
              <strong>آخر تحديث:</strong> 27 فبراير 2026
            </p>
            <p className="text-sm text-white mt-2">
              مرحباً بك في HAROUN SERVICES GENERAUX. باستخدامك لهذا التطبيق، فإنك توافق على الالتزام بالشروط والأحكام التالية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدام تطبيق HAROUN SERVICES GENERAUX، فإنك توافق على هذه الشروط وسياسة الخصوصية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              HAROUN SERVICES GENERAUX هو تطبيق لحجز خدمات الانتقال والمساعدة في السكن في المملكة العربية السعودية. نوفر:
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نقل الأثاث والعفش بشاحنات مجهزة وفريق محترف</li>
              <li>خدمات التعبئة والتغليف باحترافية عالية</li>
              <li>فك وتركيب الأثاث في الموقع القديم والجديد</li>
              <li>التنظيف الشامل قبل وبعد الانتقال</li>
              <li>التخزين المؤقت في مخازن آمنة ومكيفة</li>
              <li>المساعدة في البحث عن سكن مناسب</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">3. التسجيل والحساب</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>يجب أن يكون عمرك 18 عاماً أو أكثر للتسجيل</li>
              <li>يجب تقديم معلومات صحيحة ودقيقة عند التسجيل</li>
              <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور الخاصة بك</li>
              <li>أنت مسؤول عن جميع الأنشطة التي تحدث ضمن حسابك</li>
              <li>يجب إخطارنا فوراً بأي استخدام غير مصرح به لحسابك</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">4. الحجز والدفع</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-600 leading-relaxed">
                <strong className="text-gray-800">أ. إتمام الحجز:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>يجب ملء جميع تفاصيل الحجز المطلوبة بدقة</li>
                <li>يجب إبلاغنا بتفاصيل الأثاث والمساحات المطلوب نقلها</li>
                <li>الحجز يعتبر مؤكداً بعد استلام إشعار التأكيد</li>
                <li>نحتفظ بالحق في رفض أو إلغاء أي حجز</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ب. الأسعار:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>جميع الأسعار مُعلنة بالريال السعودي بالساعة أو اليوم</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>السعر المؤكد هو السعر وقت الحجز</li>
                <li>الأسعار تشمل الفريق والأدوات الأساسية</li>
                <li>جميع الأسعار شاملة لضريبة القيمة المضافة 15%</li>
              </ul>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                <strong className="text-gray-800">ج. طرق الدفع:</strong>
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                <li>حالياً نقبل الدفع النقدي فقط عند بدء الخدمة</li>
                <li>قريباً سنضيف طرق دفع إلكترونية آمنة</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">5. الإلغاء والاسترداد</h3>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-yellow-900">
                <strong>سياسة الإلغاء:</strong>
              </p>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li><strong>قبل 48 ساعة:</strong> إلغاء مجاني بدون أي رسوم</li>
              <li><strong>24-48 ساعة:</strong> رسوم إلغاء 30% من قيمة الحجز</li>
              <li><strong>أقل من 24 ساعة:</strong> رسوم إلغاء 60% من قيمة الحجز</li>
              <li><strong>عدم الحضور:</strong> لا يحق لك استرداد المبلغ</li>
              <li>في حالة الإلغاء من طرفنا (ظروف طارئة، إلخ)، يتم استرداد كامل المبلغ</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">6. السلوك والمسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              <strong className="text-gray-800">يجب عليك:</strong>
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>احترام فريق العمل والعمال</li>
              <li>توفير الوصول للمواقع المطلوب العمل فيها</li>
              <li>التواجد في الموعد المحدد للحجز</li>
              <li>إبلاغنا بأي ممتلكات قيمة أو حساسة</li>
              <li>عدم طلب أي خدمات غير قانونية أو غير أخلاقية</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">7. مسؤولية فريق العمل</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>جميع العمال معتمدون ولديهم تدريب احترافي</li>
              <li>الفريق ملتزم بمعايير السلامة والجودة</li>
              <li>نستخدم مواد تغليف عالية الجودة لحماية ممتلكاتك</li>
              <li>الفريق مؤمّن ضد الحوادث والأضرار</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">8. إخلاء المسؤولية</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>أنت مسؤول عن إبلاغنا بأي ممتلكات حساسة أو قيمة</li>
              <li>نوصي بالتأمين على الممتلكات باهظة الثمن</li>
              <li>لسنا مسؤولين عن أي أضرار لم يتم إبلاغنا عنها مسبقاً</li>
              <li>قد يتم تعديل نطاق الخدمة حسب الظروف الميدانية</li>
              <li>نحن لا نضمن توفر جميع العمال في جميع الأوقات</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">9. المواد والمعدات</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>نوفر جميع مواد التغليف والأدوات اللازمة</li>
              <li>نستخدم شاحنات مجهزة ومؤمنة للنقل</li>
              <li>قد تتطلب بعض الخدمات مواد إضافية بتكلفة منفصلة</li>
              <li>نستخدم معدات حديثة وآمنة</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">10. الملكية الفكرية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع المحتويات في التطبيق (نصوص، صور، شعارات) محمية بحقوق الملكية الفكرية. لا يحق لك نسخها أو توزيعها دون إذن كتابي منا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">11. التصوير والنشر</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>قد نلتقط صوراً للخدمات المنفذة لأغراض تسويقية</li>
              <li>بموافقتك، يمكننا نشر صور الخدمات في مواد ترويجية</li>
              <li>يمكنك طلب عدم نشر أي صور بإبلاغنا مسبقاً</li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">12. التعديلات على الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. التعديلات تصبح سارية فور نشرها. استمرارك في استخدام التطبيق يعني قبولك للشروط المعدلة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">13. القانون الساري</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لأنظمة وقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام التطبيق يحل وفقاً للقوانين السعودية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-3">14. اتصل بنا</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-2">
              لأي أسئلة أو استفسارات حول شروط الاستخدام، يرجى التواصل معنا:
            </p>
            <div className="bg-gradient-to-r from-[#afd68b] to-[#667855] border-2 border-[#667855] rounded-lg p-4">
              <p className="text-sm text-white"><strong>البريد الإلكتروني:</strong> support@haroun.services</p>
              <p className="text-sm text-white mt-1"><strong>الجوال:</strong> +966 555 888 999</p>
              <p className="text-sm text-white mt-1"><strong>الموقع:</strong> haroun.services</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              🚚 HAROUN SERVICES GENERAUX - جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
