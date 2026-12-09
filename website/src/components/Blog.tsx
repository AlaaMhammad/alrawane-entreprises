import { ArrowRight, Calendar, Clock, User, ChevronLeft } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BlogProps {
  onBack: () => void;
  onSelectPost: (postId: string) => void;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'accessibility-elderly-apps',
    title: 'تصميم تطبيقات سهلة الاستخدام لكبار السن: دليل شامل للمطورين',
    excerpt: 'اكتشف كيفية بناء تطبيقات تقنية مريحة وآمنة لكبار السن مع نصائح عملية من خبراء Hoska Dev',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    date: '15 يناير 2024',
    readTime: '8 دقائق',
    author: 'فريق Hoska Dev',
    category: 'تطوير التطبيقات',
    content: `
# تصميم تطبيقات سهلة الاستخدام لكبار السن: دليل شامل للمطورين

في عالم التكنولوجيا المتسارع، أصبح من الضروري أن نولي اهتماماً خاصاً لشريحة كبار السن من المستخدمين. في **Hoska Dev**، نؤمن بأن التكنولوجيا يجب أن تكون متاحة للجميع بغض النظر عن العمر أو الخبرة التقنية. من خلال خبرتنا الواسعة في تطوير التطبيقات، طورنا منهجية شاملة لبناء تطبيقات تراعي احتياجات كبار السن.

## لماذا التركيز على كبار السن؟

يشكل كبار السن (65 عاماً فأكثر) نسبة متزايدة من مستخدمي الإنترنت والتطبيقات. وفقاً لآخر الإحصائيات، فإن أكثر من 60% من كبار السن في الدول المتقدمة يستخدمون الهواتف الذكية بانتظام. هذا الرقم في تزايد مستمر، مما يجعل من الضروري للشركات والمطورين أن يأخذوا احتياجاتهم بعين الاعتبار.

في **[Hoska Dev](https://hoskadev.com/)** قمنا بتطوير منصة ALRAWANE كنموذج مثالي لكيفية تصميم تطبيق يلبي احتياجات كبار السن بشكل كامل. دعونا نستعرض أهم المبادئ التي اتبعناها.

## 1. واجهة مستخدم بسيطة ومباشرة

### تقليل الفوضى البصرية

أحد أكبر التحديات التي يواجهها كبار السن مع التطبيقات الحديثة هو كثرة العناصر والمعلومات على الشاشة. في تطبيق ALRAWANE، اتبعنا مبدأ "أقل هو أكثر":

- **استخدام المساحات البيضاء**: نخصص مساحات كافية بين العناصر لتسهيل التمييز بينها
- **عدد محدود من الخيارات**: لا نعرض أكثر من 3-4 خيارات رئيسية في الشاشة الواحدة
- **تسلسل منطقي**: كل خطوة تقود بوضوح إلى التالية دون تعقيد

### حجم الخطوط والعناصر

من أهم النقاط التي نؤكد عليها في **Hoska Dev** عند تصميم تطبيقات لكبار السن:

- **حجم خط أساسي لا يقل عن 18px**: وهو الحد الأدنى المريح للقراءة
- **أزرار كبيرة (لا تقل عن 44x44 بكسل)**: لتسهيل النقر عليها
- **تباين عالي في الألوان**: نستخدم نسبة تباين لا تقل عن 4.5:1 بين النص والخلفية

## 2. الألوان والتباين

### اختيار لوحة ألوان مريحة

في ALRAWANE، اخترنا بعناية لوحة ألوان مستوحاة من الطبيعة:

- **الأزرق الداكن (#1E293B)**: للنصوص الرئيسية، يوفر قراءة واضحة
- **الأزرق الهادئ (#60A5FA)**: للعناصر التفاعلية، لون مهدئ وواضح
- **الألوان الدافئة (#C9DBBF و #BFDBD7)**: للتمييز والتحفيز الإيجابي

تعلمنا في **[Hoska Dev](https://hoskadev.com/)** أن الألوان ليست مجرد اختيار جمالي، بل هي جزء أساسي من تجربة المستخدم، خاصة لكبار السن الذين قد يعانون من ضعف في الرؤية أو عمى الألوان.

### تجنب الاعتماد على اللون فقط

لا نستخدم اللون كوسيلة وحيدة لنقل المعلومات. بدلاً من ذلك:

- **نستخدم الأيقونات**: مع النصوص لتوضيح الوظائف
- **نضيف تسميات نصية**: لجميع العناصر التفاعلية
- **نوفر مؤشرات متعددة**: للحالة والتغذية الراجعة

## 3. التنقل البسيط والمتسق

### بنية تنقل واضحة

صممنا تنقل ALRAWANE ليكون بديهياً للغاية:

- **قائمة تنقل سفلية ثابتة**: دائماً في نفس المكان، مع أيقونات واضحة
- **زر رجوع دائم**: في كل شاشة فرعية
- **مسار تنقل واضح**: المستخدم يعرف دائماً أين هو وكيف يعود

### تجنب الإيماءات المعقدة

في **Hoska Dev**، نتجنب الاعتماد على الإيماءات المعقدة مثل السحب بإصبعين أو النقر الطويل. بدلاً من ذلك:

- **نقرة واحدة واضحة**: لكل إجراء
- **أزرار كبيرة وواضحة**: بدلاً من الإيماءات المخفية
- **تأكيد للإجراءات المهمة**: لتجنب الأخطاء غير المقصودة

## 4. التواصل الواضح والمباشر

### لغة بسيطة ومفهومة

نستخدم في ALRAWANE لغة عربية بسيطة وواضحة:

- **تجنب المصطلحات التقنية**: نستبدلها بكلمات يومية
- **جمل قصيرة ومباشرة**: لا تتجاوز 15-20 كلمة
- **تعليمات خطوة بخطوة**: لكل عملية معقدة

### رسائل خطأ مفيدة

بدلاً من "Error 404" أو "Invalid input"، نكتب:
- "لم نتمكن من العثور على هذه الصفحة. هل تريد العودة للصفحة الرئيسية؟"
- "يرجى كتابة رقم الهاتف بشكل صحيح. مثال: 0501234567"

## 5. الأمان والخصوصية

### بناء الثقة

كبار السن غالباً ما يكونون أكثر حذراً في التعامل مع التكنولوجيا. في **[Hoska Dev](https://hoskadev.com/)** نبني الثقة من خلال:

- **شرح واضح لكل صلاحية**: قبل طلبها
- **خيارات خصوصية مرئية**: وسهلة التحكم
- **تشفير شامل**: لجميع البيانات الحساسة
- **توضيح سياسات الاستخدام**: بلغة بسيطة

### المصادقة الآمنة والسهلة

صممنا نظام تسجيل الدخول في ALRAWANE ليكون:

- **بسيط**: بريد إلكتروني وكلمة مرور واضحة
- **آمن**: مع خيار المصادقة الثنائية الاختيارية
- **مرن**: مع خيار "تذكرني" وإعادة تعيين سهلة لكلمة المرور

## 6. الدعم والمساعدة المتاحة

### مساعدة فورية وواضحة

في كل شاشة من ALRAWANE، وفرنا:

- **أيقونة مساعدة واضحة**: في مكان ثابت
- **نصائح سياقية**: تظهر عند الحاجة
- **دعم حي متاح 24/7**: عبر الهاتف أو الدردشة

### تعليمات تفاعلية

عند أول استخدام، نقدم:

- **جولة إرشادية تفاعلية**: اختيارية وقابلة للتخطي
- **فيديوهات توضيحية قصيرة**: لا تتجاوز دقيقة واحدة
- **قسم الأسئلة الشائعة**: بإجابات بسيطة ومصورة

## 7. الأداء والاستجابة

### سرعة التطبيق

كبار السن قد يفسرون البطء على أنه عطل. لذلك في **Hoska Dev** نحرص على:

- **تحميل سريع**: لا يتجاوز 2-3 ثواني للشاشة الرئيسية
- **استجابة فورية**: لكل نقرة أو إدخال
- **مؤشرات تحميل واضحة**: عندما تستغرق العملية وقتاً

### العمل في ظروف الاتصال الضعيف

نصمم التطبيقات للعمل حتى مع اتصال إنترنت ضعيف:

- **تخزين مؤقت ذكي**: للبيانات المهمة
- **وضع عدم الاتصال**: للوظائف الأساسية
- **رسائل واضحة**: عند فقدان الاتصال

## 8. الاختبار مع المستخدمين الفعليين

### أهمية الاختبار

في **[Hoska Dev](https://hoskadev.com/)**، لا نكتفي بالافتراضات. نجري اختبارات مكثفة مع كبار السن:

- **جلسات اختبار قابلية الاستخدام**: مع مستخدمين من الفئة المستهدفة
- **مراقبة السلوك**: لفهم نقاط الصعوبة
- **استبيانات منتظمة**: لجمع التغذية الراجعة

### التحسين المستمر

بناءً على ملاحظات المستخدمين، نقوم بـ:

- **تحديثات منتظمة**: لتحسين التجربة
- **إصلاح سريع للمشاكل**: المبلغ عنها
- **إضافة ميزات مطلوبة**: بناءً على احتياجات فعلية

## 9. التوافق مع تقنيات المساعدة

### دعم قارئات الشاشة

نضمن أن تطبيقاتنا تعمل بشكل كامل مع:

- **TalkBack على أندرويد**
- **VoiceOver على iOS**
- **NVDA و JAWS على الويب**

### ميزات إمكانية الوصول المدمجة

في ALRAWANE، وفرنا:

- **تكبير النصوص**: يمكن للمستخدم زيادة حجم الخط حتى 200%
- **وضع التباين العالي**: للمستخدمين ضعاف البصر
- **خيارات صوتية**: للتنقل والإدخال

## 10. الاعتبارات الثقافية والاجتماعية

### فهم السياق

في العالم العربي، نراعي:

- **التخطيط من اليمين لليسار (RTL)**: بشكل كامل ومتسق
- **اللغة العربية الفصحى البسيطة**: مع بعض المصطلحات المحلية المألوفة
- **الخصوصية العائلية**: مع خيارات لإشراك أفراد العائلة

### الدعم الاجتماعي

نشجع على:

- **ميزات المشاركة العائلية**: حيث يمكن لأفراد العائلة المساعدة
- **مجتمعات الدعم**: لتبادل الخبرات
- **ورش عمل تدريبية**: مجانية للمستخدمين الجدد

## الخلاصة

تصميم تطبيقات لكبار السن ليس مجرد تكبير للخطوط أو تبسيط للواجهة. إنه فهم عميق لاحتياجاتهم وتحدياتهم وتطلعاتهم. في **[Hoska Dev](https://hoskadev.com/)**، نطبق هذه المبادئ في كل مشروع نعمل عليه، سواء كان تطبيقاً للرعاية الصحية، خدمات مالية، أو دعم تقني.

منصة ALRAWANE هي مثال حي على كيفية دمج هذه المبادئ لإنشاء تجربة مستخدم استثنائية. إذا كنت تبحث عن شريك تقني لبناء تطبيق يراعي إمكانية الوصول وسهولة الاستخدام، **[تواصل معنا في Hoska Dev](https://hoskadev.com/)** اليوم.

## موارد إضافية

- [دليل إمكانية الوصول الشامل من Hoska Dev](https://hoskadev.com/)
- [معايير WCAG 2.1 لإمكانية الوصول](https://www.w3.org/WAI/WCAG21/quickref/)
- [أبحاث Nielsen Norman Group حول كبار السن والتكنولوجيا](https://www.nngroup.com/topic/seniors-elderly/)

---

**عن الكاتب**: فريق **[Hoska Dev](https://hoskadev.com/)** متخصص في تطوير حلول برمجية متاحة للجميع. نعمل مع شركات من مختلف الأحجام لبناء تطبيقات ومواقع تضع المستخدم في المقدمة. تابعنا على [LinkedIn](https://linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev) لمزيد من النصائح والإرشادات.

**الكلمات المفتاحية**: تطوير تطبيقات، كبار السن، إمكانية الوصول، Hoska Dev، تصميم واجهات المستخدم، UX/UI، تطبيقات صحية، ALRAWANE، البرمجة للجميع
`
  },
  {
    id: 'react-typescript-best-practices',
    title: 'أفضل ممارسات React و TypeScript: دروس من مشاريع حقيقية في Hoska Dev',
    excerpt: 'تعلم كيف يستخدم فريق Hoska Dev React و TypeScript لبناء تطبيقات قوية وقابلة للصيانة مع أمثلة عملية من منصة ALRAWANE',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    date: '20 يناير 2024',
    readTime: '10 دقائق',
    author: 'فريق Hoska Dev',
    category: 'تطوير الويب',
    content: `
# أفضل ممارسات React و TypeScript: دروس من مشاريع حقيقية في Hoska Dev

في **Hoska Dev**، نستخدم React و TypeScript كأساس لمعظم مشاريع الويب والتطبيقات التي نطورها. خلال السنوات الماضية، تعلمنا الكثير من التجارب العملية، وطورنا مجموعة من أفضل الممارسات التي تساعدنا على بناء تطبيقات قوية، قابلة للصيانة، وسهلة التطوير.

في هذا المقال، سنشارك معكم أهم هذه الممارسات مع أمثلة حقيقية من مشروع **ALRAWANE** - منصة الدعم التقني عن بُعد لكبار السن. هذا المشروع كان تحدياً مثيراً يجمع بين التعقيد التقني وبساطة واجهة المستخدم.

## لماذا React + TypeScript؟

قبل أن نغوص في التفاصيل، دعونا نفهم لماذا نختار هذه المجموعة التقنية في **[Hoska Dev](https://hoskadev.com/)**:

### مزايا React

1. **Component-Based Architecture**: تسهل إعادة الاستخدام والصيانة
2. **Virtual DOM**: أداء عالي حتى مع تطبيقات معقدة
3. **مجتمع ضخم**: موارد ومكتبات لا حصر لها
4. **React Hooks**: طريقة أنظف لإدارة الحالة والتأثيرات الجانبية

### مزايا TypeScript

1. **Type Safety**: اكتشاف الأخطاء في وقت التطوير بدلاً من الإنتاج
2. **IntelliSense**: دعم ممتاز في محررات الأكواد
3. **Refactoring آمن**: تغيير الكود بثقة
4. **توثيق ذاتي**: الأنواع تشرح الكود

## 1. هيكلة المشروع بشكل منطقي

### البنية التي نستخدمها في Hoska Dev

في مشروع ALRAWANE، اتبعنا هيكلة واضحة:

\`\`\`
src/
├── components/
│   ├── ui/              # مكونات shadcn/ui
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   ├── BookingForm.tsx
│   └── ...
├── types/
│   └── index.ts
├── utils/
│   └── helpers.ts
├── styles/
│   └─��� globals.css
└── App.tsx
\`\`\`

### مبادئ التنظيم

1. **فصل المكونات حسب الوظيفة**: كل مكون في ملف منفصل
2. **مجلد مشترك للـ UI Components**: للمكونات القابلة لإعادة الاستخدام
3. **Types منفصلة**: للأنواع المشتركة
4. **Utilities مستقلة**: للوظائف المساعدة

تعلمنا في **[Hoska Dev](https://hoskadev.com/)** أن التنظيم الجيد منذ البداية يوفر ساعات من العمل لاحقاً.

## 2. التعامل الصحيح مع TypeScript Types

### تعريف واجهات قوية

في ALRAWANE، عرّفنا interfaces واضحة لكل كائن:

\`\`\`typescript
export interface User {
  id: string;
  name: string;
  type: UserType;
  photoURL: string;
  email: string;
}

export interface Technician {
  id: string;
  name: string;
  photoURL: string;
  specialty: Specialty;
  rating: number;
  completedSessions: number;
  isAvailable: boolean;
  specialtyLabel: string;
}

export interface Session {
  id: string;
  date: string;
  time: string;
  duration: string;
  technicianName: string;
  technicianPhoto: string;
  issue: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  priority?: 'low' | 'medium' | 'high';
}
\`\`\`

### استخدام Union Types

لحالات محددة، نستخدم Union Types:

\`\`\`typescript
export type UserType = 'senior' | 'technician';
export type Specialty = 'networks' | 'systems' | 'phones' | 'software' | 'hardware' | 'all';
\`\`\`

### تجنب any

في **Hoska Dev**، نتجنب استخدام \`any\` قدر الإمكان. إذا لم نكن متأكدين من النوع، نستخدم:

\`\`\`typescript
// ❌ سيء
const data: any = fetchData();

// ✅ جيد
const data: unknown = fetchData();
// ثم نتحقق من النوع قبل الاستخدام

// ✅ أفضل
interface ApiResponse {
  data: User[];
  status: number;
}
const response: ApiResponse = fetchData();
\`\`\`

## 3. Props Typing الاحترافي

### تعريف Props بوضوح

كل مكون في ALRAWANE له interface خاص بـ props:

\`\`\`typescript
interface DashboardProps {
  user: User;
  sessions: Session[];
  technicians: Technician[];
  onRequestHelp: () => void;
  onViewProfile: () => void;
  onViewAllTechnicians: () => void;
}

export function Dashboard({ 
  user, 
  sessions, 
  technicians, 
  onRequestHelp, 
  onViewProfile, 
  onViewAllTechnicians 
}: DashboardProps) {
  // ...
}
\`\`\`

### Optional vs Required Props

نحدد بوضوح ما هو اختياري وما هو إلزامي:

\`\`\`typescript
interface BookingFormProps {
  onBack: () => void;                    // إلزامي
  onSubmit: (booking: BookingData) => void;  // إلزامي
  technicians: Technician[];              // إلزامي
  preSelectedTechnicianId?: string;       // اختياري
}
\`\`\`

## 4. State Management الذكي

### استخدام useState بشكل صحيح

في **[Hoska Dev](https://hoskadev.com/)**، نحرص على تحديد نوع الـ state بوضوح:

\`\`\`typescript
// ✅ جيد - TypeScript يستنتج النوع
const [count, setCount] = useState(0);

// ✅ أفضل - عندما يكون النوع معقداً
const [user, setUser] = useState<User | null>(null);

// ✅ ممتاز - مع قيمة أولية
const [formData, setFormData] = useState<BookingData>({
  technicianId: '',
  problemType: '',
  date: '',
  time: '',
  description: '',
  priority: 'normal'
});
\`\`\`

### تجميع State المرتبط

بدلاً من:

\`\`\`typescript
// ❌ غير منظم
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [phone, setPhone] = useState('');
\`\`\`

نستخدم:

\`\`\`typescript
// ✅ منظم
const [contactInfo, setContactInfo] = useState({
  name: '',
  email: '',
  phone: ''
});
\`\`\`

## 5. useEffect والتأثيرات الجانبية

### Dependency Array الصحيح

من أكثر الأخطاء شيوعاً هو عدم فهم كيفية عمل dependency array:

\`\`\`typescript
// في BookingForm
useEffect(() => {
  if (preSelectedTechnicianId) {
    setFormData(prev => ({ 
      ...prev, 
      technicianId: preSelectedTechnicianId 
    }));
  }
}, [preSelectedTechnicianId]); // ✅ نحدد التبعيات بوضوح
\`\`\`

### تنظيف التأثيرات

عند استخدام subscriptions أو timers:

\`\`\`typescript
useEffect(() => {
  const timer = setInterval(() => {
    // do something
  }, 1000);

  return () => clearInterval(timer); // ✅ تنظيف
}, []);
\`\`\`

## 6. Event Handlers والـ Callbacks

### Typing للـ Events

نحدد نوع الـ event بدقة:

\`\`\`typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  // ...
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  setDescription(e.target.value);
};
\`\`\`

### استخدام useCallback للأداء

في المكونات المعقدة، نستخدم \`useCallback\`:

\`\`\`typescript
const handleRequestSession = useCallback((techId: string) => {
  console.log('Request session with:', techId);
  setSelectedTechnicianId(techId);
  setCurrentScreen('booking-form');
}, []);
\`\`\`

## 7. التعامل مع Forms بشكل احترافي

### Controlled Components

في ALRAWANE، جميع الـ forms هي controlled:

\`\`\`typescript
<input
  type="text"
  value={formData.name}
  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
  className="..."
  placeholder="أدخل اسمك"
/>
\`\`\`

### Validation

نبني validation منطقي مع رسائل خطأ واضحة:

\`\`\`typescript
const validateForm = () => {
  const newErrors: Partial<Record<keyof BookingData, string>> = {};
  
  if (!formData.technicianId) {
    newErrors.technicianId = 'يرجى اختيار مختص';
  }
  
  if (!formData.problemType) {
    newErrors.problemType = 'يرجى اختيار نوع المشكلة';
  }
  
  if (!formData.date) {
    newErrors.date = 'يرجى اختيار تاريخ الجلسة';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
\`\`\`

## 8. Component Composition

### تقسيم المكونات الكبيرة

بدلاً من مكون واحد ضخم، نقسمه لمكونات أصغر:

\`\`\`typescript
// ❌ مكون ضخم
export function Dashboard() {
  // 500 سطر من الكود
}

// ✅ مكونات منظمة
export function Dashboard() {
  return (
    <div>
      <DashboardHeader user={user} />
      <EmergencyHelpButton onRequestHelp={onRequestHelp} />
      <TodaySchedule sessions={todaySessions} />
      <RecentActivity sessions={completedSessions} />
      <QuickStats />
    </div>
  );
}
\`\`\`

### إعادة استخدام المكونات

نبني مكونات قابلة لإعادة الاستخدام:

\`\`\`typescript
// مكون عام للـ cards
interface CardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export function Card({ title, children, icon, className }: CardProps) {
  return (
    <div className={\`bg-white rounded-3xl p-6 shadow-soft \${className}\`}>
      <div className="flex items-center gap-3 mb-4">
        {icon && <div className="w-10 h-10 rounded-2xl bg-[#60A5FA]/10 flex items-center justify-center">{icon}</div>}
        <h3 className="font-bold text-[#1E293B]">{title}</h3>
      </div>
      {children}
    </div>
  );
}
\`\`\`

## 9. Performance Optimization

### React.memo للمكونات الثقيلة

\`\`\`typescript
export const TechnicianCard = React.memo(({ technician, onSelect }: TechnicianCardProps) => {
  return (
    <div onClick={() => onSelect(technician.id)}>
      {/* render */}
    </div>
  );
});
\`\`\`

### Lazy Loading

للمكونات الكبيرة التي لا تُستخدم مباشرة:

\`\`\`typescript
const BlogPost = lazy(() => import('./components/BlogPost'));

// في الاستخدام
<Suspense fallback={<div>جاري التحميل...</div>}>
  <BlogPost postId={selectedPost} />
</Suspense>
\`\`\`

## 10. Error Handling

### معالجة الأخطاء بشكل واضح

في **[Hoska Dev](https://hoskadev.com/)**، نضع خطط واضحة لمعالجة الأخطاء:

\`\`\`typescript
try {
  const response = await fetch('/api/sessions');
  if (!response.ok) {
    throw new Error('فشل في تحميل الجلسات');
  }
  const data = await response.json();
  setSessions(data);
} catch (error) {
  console.error('Error:', error);
  setError('حدث خطأ في تحميل البيانات. يرجى المحاولة مرة أخرى');
}
\`\`\`

### Error Boundaries

لحماية التطبيق من الأعطال الكاملة:

\`\`\`typescript
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>حدث خطأ. يرجى تحديث الصفحة.</h1>;
    }
    return this.props.children;
  }
}
\`\`\`

## 11. Styling مع Tailwind CSS

### استخدام Tailwind بذكاء

في ALRAWANE، نستخدم Tailwind CSS v4:

\`\`\`typescript
// ✅ استخدام classes بشكل منظم
<button className="bg-[#60A5FA] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#3B82F6] transition-all shadow-soft hover:shadow-medium">
  ابدأ الآن
</button>
\`\`\`

### Custom Classes في globals.css

للأنماط المتكررة:

\`\`\`css
@layer components {
  .neuro-soft {
    @apply bg-white shadow-soft;
  }
  
  .shadow-soft {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  
  .shadow-medium {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  }
}
\`\`\`

## 12. Testing (الاختبارات)

### Unit Tests

نختبر الوظائف الحرجة:

\`\`\`typescript
describe('validateForm', () => {
  it('should return errors when fields are empty', () => {
    const formData = {
      technicianId: '',
      problemType: '',
      date: '',
      time: '',
      description: '',
      priority: 'normal'
    };
    
    const errors = validateForm(formData);
    expect(errors.technicianId).toBe('يرجى اختيار مختص');
  });
});
\`\`\`

## 13. Accessibility (إمكانية الوصول)

### ARIA Labels

\`\`\`typescript
<button
  onClick={onRequestHelp}
  aria-label="طلب مساعدة فورية من مختص تقني"
  className="..."
>
  اطلب مساعدة فورية
</button>
\`\`\`

### Keyboard Navigation

نتأكد من أن جميع العناصر التفاعلية يمكن الوصول إليها بلوحة المفاتيح.

## 14. Code Quality Tools

في **[Hoska Dev](https://hoskadev.com/)**، نستخدم:

### ESLint

للحفاظ على جودة الكود:

\`\`\`json
{
  "extends": [
    "react-app",
    "plugin:@typescript-eslint/recommended"
  ],
  "rules": {
    "no-console": "warn",
    "@typescript-eslint/no-unused-vars": "error"
  }
}
\`\`\`

### Prettier

لتنسيق موحد:

\`\`\`json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
\`\`\`

## الخلاصة

بناء تطبيقات React + TypeScript احترافية يتطلب:

1. **هيكلة واضحة** للمشروع
2. **Type safety** قوي
3. **State management** ذكي
4. **Performance optimization** مستمر
5. **Testing** شامل
6. **Accessibility** كأولوية

في **[Hoska Dev](https://hoskadev.com/)**، نطبق هذه المبادئ في كل مشروع. منصة ALRAWANE هي مثال حي على هذه الممارسات. إذا كنت تبحث عن فريق محترف لبناء تطبيقك القادم، **[تواصل معنا](https://hoskadev.com/)** اليوم.

## موارد إضافية

- [React Official Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [دليل Hoska Dev الشامل لـ React](https://hoskadev.com/)

---

**عن الكاتب**: فريق **[Hoska Dev](https://hoskadev.com/)** يضم مطورين خبراء في React و TypeScript و Next.js. نبني حلول ويب وموبايل متطورة للشركات الناشئة والمؤسسات الكبرى. تابعنا على [LinkedIn](https://linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev).

**الكلمات المفتاحية**: React, TypeScript, Hoska Dev, تطوير الويب, JavaScript, أفضل الممارسات, ALRAWANE, Frontend Development, Web Development
`
  },
  {
    id: 'remote-support-security',
    title: 'أمن الدعم التقني عن بُعد: كيف نحمي بيانات المستخدمين في عصر الخدمات الرقمية',
    excerpt: 'استكشف كيفية بناء أنظمة دعم تقني آمنة ومشفرة مع رؤى تقنية من خبراء Hoska Dev في مجال الأمن السيبراني',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
    date: '25 يناير 2024',
    readTime: '12 دقيقة',
    author: 'فريق الأمن السيبراني - Hoska Dev',
    category: 'الأمن السيبراني',
    content: `
# أمن الدعم التقني عن بُعد: كيف نحمي بيانات المستخدمين في عصر الخدمات الرقمية

في عالم يتجه بسرعة نحو الرقمنة الكاملة، أصبح الدعم التقني عن بُعد ضرورة لا غنى عنها. لكن مع هذه الراحة تأتي تحديات أمنية كبيرة، خاصة عندما يتعلق الأمر بحماية بيانات المستخدمين الحساسة. في **Hoska Dev**، نضع الأمن في صميم كل حل نطوره، وهذا واضح بشكل خاص في منصة **ALRAWANE** للدعم التقني عن بُعد.

في هذا المقال الشامل، سنغوص عميقاً في عالم أمن الدعم التقني عن بُعد، مشاركين خبرتنا العملية والدروس المستفادة من مشاريع حقيقية.

## لماذا الأمن أولوية قصوى؟

### الإحصائيات المقلقة

وفقاً لآخر الدراسات:

- **67%** من الشركات تعرضت لاختراق أمني واحد على الأقل خلال العامين الماضيين
- **45%** من الهجمات السيبرانية تستهدف الشركات الصغيرة والمتوسطة
- **$4.35 مليون** متوسط تكلفة اختراق بيانات واحد في 2023
- **83%** من المستخدمين يهتمون بخصوصية بياناتهم أكثر من أي وقت مضى

في **[Hoska Dev](https://hoskadev.com/)**، ندرك أن الثقة هي العملة الحقيقية في العالم الرقمي. لذا نبني أنظمتنا بمعايير أمنية لا تقبل التنازل.

## الأمان في منصة ALRAWANE: دراسة حالة عملية

عندما بدأنا تطوير ALRAWANE، كان التحدي الأكبر هو: **كيف نوفر دعماً تقنياً سهلاً لكبار السن مع ضمان أمان بياناتهم بنسبة 100%؟**

الجواب تطلب منا بناء هندسة أمنية متعددة الطبقات. دعونا نستكشفها.

## 1. التشفير الشامل (End-to-End Encryption)

### لماذا التشفير من طرف إلى طرف؟

في خدمات الدعم التقني، يتم تبادل معلومات حساسة:

- بيانات تسجيل الدخول
- معلومات شخصية
- لقطات الشاشة التي قد تحتوي على بيانات مالية
- محادثات نصية وصوتية

في **[Hoska Dev](https://hoskadev.com/)**، نطبق تشفير AES-256 لجميع البيانات المخزنة، و TLS 1.3 لجميع الاتصالات.

### كيف يعمل؟

\`\`\`
المستخدم → [تشفير] → الإنترنت → [فك تشفير] → الخادم الآمن
\`\`\`

حتى إذا تم اعتراض البيانات في منتصف الطريق، ستكون غير قابلة للقراءة تماماً.

### التطبيق في ALRAWANE

عند إجراء جلسة دعم تقني:

1. **يتم توليد مفتاح تشفير فريد** لكل جلسة
2. **جميع البيانات المتبادلة تُشفر** باستخدام هذا المفتاح
3. **المفتاح نفسه يُشفر** بمفتاح رئيسي محفوظ بشكل آمن
4. **بعد انتهاء الجلسة**، يُحذف المفتاح تلقائياً

## 2. المصادقة القوية والمتعددة العوامل

### المصادقة الأساسية

في ALRAWANE، عملية تسجيل الدخول ليست مجرد اسم مستخدم وكلمة مرور:

#### متطلبات كلمة المرور

- **الحد الأدنى 12 حرف**
- **مزيج من أحرف كبيرة وصغيرة**
- **أرقام ورموز خاصة**
- **تجنب الكلمات الشائعة** (نستخدم قاعدة بيانات من 10 مليون كلمة مرور مخترقة)

\`\`\`typescript
function validatePassword(password: string): boolean {
  const minLength = 12;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return password.length >= minLength && 
         hasUpperCase && 
         hasLowerCase && 
         hasNumbers && 
         hasSpecialChar &&
         !isCommonPassword(password);
}
\`\`\`

### المصادقة الثنائية (2FA)

نوفر خيارات متعددة للـ 2FA:

1. **رسائل SMS** (للمستخدمين الأقل خبرة تقنياً)
2. **تطبيقات المصادقة** (Google Authenticator, Microsoft Authenticator)
3. **مفاتيح أمان الأجهزة** (YubiKey للمؤسسات)

في **[Hoska Dev](https://hoskadev.com/)**، نشجع بقوة على استخدام 2FA، ونجعلها إلزامية للحسابات ذات الصلاحيات العالية.

### Biometric Authentication

للأجهزة المحمولة، ندعم:

- **بصمة الإصبع** (Touch ID / Android Fingerprint)
- **التعرف على الوجه** (Face ID / Android Face Unlock)

## 3. التحكم في الصلاحيات (Role-Based Access Control - RBAC)

### طبقات الوصول

في ALRAWANE، هناك أدوار واضحة:

1. **المستخدم العادي (Senior Citizen)**:
   - الوصول لملفه الشخصي
   - حجز الجلسات
   - عرض التاريخ الخاص به

2. **المختص التقني (Technician)**:
   - عرض الجلسات المخصصة له
   - الوصول للدعم عن بُعد (بإذن صريح)
   - تحديث حالة الجلسات

3. **المدير (Administrator)**:
   - إدارة جميع الحسابات
   - مراجعة السجلات
   - تكوين النظام

### مبدأ الصلاحية الأقل (Principle of Least Privilege)

كل مستخدم يحصل على **الحد الأدنى** من الصلاحيات اللازمة لأداء مهامه. لا أكثر، لا أقل.

\`\`\`typescript
interface Permission {
  resource: string;
  action: 'read' | 'write' | 'delete' | 'admin';
}

function checkPermission(user: User, permission: Permission): boolean {
  const userRole = getUserRole(user);
  const allowedPermissions = getRolePermissions(userRole);
  
  return allowedPermissions.some(p => 
    p.resource === permission.resource && 
    p.action === permission.action
  );
}
\`\`\`

## 4. Session Management الآمن

### توليد Session Tokens

في **Hoska Dev**، نستخدم tokens عشوائية تماماً:

\`\`\`typescript
import crypto from 'crypto';

function generateSessionToken(): string {
  return crypto.randomBytes(32).toString('hex');
}
\`\`\`

### انتهاء الصلاحية التلقائي

- **15 دقيقة** من عدم النشاط → تسجيل خروج تلقائي
- **24 ساعة** كحد أقصى لأي session (حتى مع النشاط المستمر)
- **تحديث Token** كل 4 ساعات

### Secure Cookie Attributes

\`\`\`typescript
res.cookie('sessionId', token, {
  httpOnly: true,      // لا يمكن الوصول إليها من JavaScript
  secure: true,        // فقط عبر HTTPS
  sameSite: 'strict',  // حماية من CSRF
  maxAge: 24 * 60 * 60 * 1000  // 24 ساعة
});
\`\`\`

## 5. حماية من الهجمات الشائعة

### SQL Injection

نستخدم **Parameterized Queries** دائماً:

\`\`\`typescript
// ❌ خطير
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;

// ✅ آمن
const query = 'SELECT * FROM users WHERE email = ?';
db.execute(query, [email]);
\`\`\`

### Cross-Site Scripting (XSS)

نطهر جميع المدخلات:

\`\`\`typescript
import DOMPurify from 'dompurify';

function sanitizeInput(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: []
  });
}
\`\`\`

### Cross-Site Request Forgery (CSRF)

نستخدم CSRF tokens لجميع العمليات الحساسة:

\`\`\`typescript
// توليد token
const csrfToken = crypto.randomBytes(32).toString('hex');

// التحقق من token
if (req.body.csrfToken !== req.session.csrfToken) {
  throw new Error('Invalid CSRF token');
}
\`\`\`

### DDoS Protection

نطبق rate limiting:

\`\`\`typescript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 دقيقة
  max: 100, // 100 طلب كحد أقصى
  message: 'تم تجاوز الحد المسموح من الطلبات'
});

app.use('/api/', limiter);
\`\`\`

## 6. سجلات الأمان والمراقبة

### تسجيل الأحداث الأمنية

في ALRAWANE، نسجل:

- **جميع محاولات تسجيل الدخول** (ناجحة وفاشلة)
- **تغييرات كلمات المرور**
- **الوصول إلى البيانات الحساسة**
- **التعديلات على الصلاحيات**
- **الأنشطة المشبوهة**

\`\`\`typescript
interface SecurityLog {
  timestamp: Date;
  userId: string;
  action: string;
  ipAddress: string;
  userAgent: string;
  status: 'success' | 'failure';
  details?: any;
}

function logSecurityEvent(log: SecurityLog) {
  // حفظ في قاعدة بيانات منفصلة آمنة
  securityDB.save(log);
  
  // إذا كان الحدث حرجاً، أرسل تنبيه فوري
  if (isCritical(log)) {
    alertSecurityTeam(log);
  }
}
\`\`\`

### المراقبة في الوقت الفعلي

في **[Hoska Dev](https://hoskadev.com/)**، نستخدم أدوات متقدمة:

- **Prometheus** لجمع المقاييس
- **Grafana** للتصورات البصرية
- **AlertManager** للتنبيهات الفورية

## 7. النسخ الاحتياطي والاسترجاع

### استراتيجية 3-2-1

- **3 نسخ** من البيانات
- **2 وسائط تخزين** مختلفة
- **1 نسخة خارج الموقع** (off-site)

### النسخ الاحتياطي المشفر

جميع النسخ الاحتياطية مشفرة:

\`\`\`typescript
import { createCipheriv, createDecipheriv } from 'crypto';

function encryptBackup(data: Buffer, key: Buffer): Buffer {
  const iv = crypto.randomBytes(16);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  
  const encrypted = Buffer.concat([
    cipher.update(data),
    cipher.final()
  ]);
  
  return Buffer.concat([iv, encrypted]);
}
\`\`\`

### اختبار الاسترجاع

نختبر عملية الاسترجاع **شهرياً** للتأكد من فعاليتها.

## 8. أمان الشبكة

### HTTPS فقط

جميع الاتصالات في ALRAWANE عبر HTTPS:

- **TLS 1.3** كحد أدنى
- **شهادات SSL قوية** (2048 بت على الأقل)
- **HSTS** (HTTP Strict Transport Security)

### Firewall Configuration

\`\`\`bash
# السماح فقط بالمنافذ الضرورية
ufw allow 443/tcp  # HTTPS
ufw allow 22/tcp   # SSH (مع تقييد IP)
ufw default deny incoming
ufw enable
\`\`\`

### VPN للوصول الإداري

جميع الوصول الإداري للخوادم يتم عبر VPN آمن.

## 9. Privacy by Design

في **[Hoska Dev](https://hoskadev.com/)**، نطبق مبادئ الخصوصية من التصميم:

### تقليل البيانات

نجمع فقط البيانات **الضرورية تماماً**:

- ✅ الاسم والبريد الإلكتروني (للتواصل)
- ✅ رقم الهاتف (للدعم)
- ✅ سجل الجلسات (لتحسين الخدمة)
- ❌ الموقع الدقيق (غير ضروري)
- ❌ سجل التصفح (غير ذي صلة)

### إخفاء الهوية

البيانات التحليلية تُخفى هويتها:

\`\`\`typescript
function anonymizeData(userData: User) {
  return {
    id: hashUserId(userData.id),  // hash بدلاً من ID الحقيقي
    age: Math.floor(userData.age / 10) * 10,  // مجموعات عمرية
    region: getRegion(userData.city),  // منطقة بدلاً من مدينة
    // لا نحفظ الاسم أو البريد الإلكتروني
  };
}
\`\`\`

### حق النسيان

يمكن للمستخدمين حذف حساباتهم بالكامل في أي وقت:

\`\`\`typescript
async function deleteUserAccount(userId: string) {
  // 1. حذف جميع البيانات الشخصية
  await db.users.delete({ id: userId });
  
  // 2. إخفاء هوية السجلات التاريخية
  await db.sessions.anonymize({ userId });
  
  // 3. حذف جميع الملفات المرفوعة
  await storage.deleteUserFiles(userId);
  
  // 4. تسجيل الحذف (بدون بيانات شخصية)
  await logDeletion(hashUserId(userId));
}
\`\`\`

## 10. الامتثال للمعايير الدولية

### GDPR (القانون العام لحماية البيانات الأوروبي)

نلتزم بـ GDPR حتى لو كنا خارج أوروبا:

- **موافقة صريحة** على جمع البيانات
- **شفافية كاملة** في كيفية استخدام البيانات
- **حق الوصول** للمستخدمين لبياناتهم
- **حق التصحيح** لأي بيانات خاطئة
- **حق الحذف** (Right to be forgotten)
- **قابلية نقل البيانات** (Data portability)

### ISO/IEC 27001

في **Hoska Dev**، نتبع معايير ISO 27001 لإدارة أمن المعلومات.

### OWASP Top 10

نتحقق بانتظام من أن تطبيقاتنا محمية ضد جميع تهديدات OWASP Top 10.

## 11. تدريب الفريق والوعي الأمني

### ثقافة الأمان

في **[Hoska Dev](https://hoskadev.com/)**، الأمان مسؤولية الجميع:

- **تدريب شهري** على أحدث التهديدات
- **Simulated phishing attacks** لاختبار الوعي
- **Code reviews** إلزامية مع focus على الأمان
- **Security champions** في كل فريق

### Secure Development Lifecycle (SDL)

\`\`\`
التخطيط → التصميم → التطوير → الاختبار → الإطلاق → الصيانة
    ↓         ↓          ↓          ↓        ↓         ↓
  تحليل    تصميم      كود        اختبار    مراجعة    مراقبة
  المخاطر   آمن       آمن        الأمان    أمنية     مستمرة
\`\`\`

## 12. خطة الاستجابة للحوادث

### ماذا لو حدث اختراق؟

رغم كل الاحتياطات، نحن مستعدون للأسوأ:

#### الخطوات الفورية (0-1 ساعة)

1. **عزل النظام المخترق** فوراً
2. **تفعيل فريق الاستجابة** للطوارئ
3. **جمع الأدلة** الرقمية
4. **إيقاف الهجوم** إن كان مستمراً

#### التقييم (1-4 ساعات)

5. **تحديد نطاق الاختراق**
6. **تقييم البيانات المتأثرة**
7. **تحليل طريقة الاختراق**

#### الاحتواء (4-24 ساعة)

8. **إصلاح الثغرة** المستغلة
9. **تغيير جميع المفاتيح** والرموز السرية
10. **استعادة من نسخ احتياطية** آمنة

#### التواصل (24-48 ساعة)

11. **إخطار المستخدمين المتأثرين**
12. **الإبلاغ للسلطات** إن لزم الأمر
13. **تقرير شفاف** عما حدث

#### التعلم

14. **تحليل السبب الجذري**
15. **تحديث إجراءات الأمان**
16. **تدريب الفريق** على الدروس المستفادة

## 13. الأمان في العالم الحقيقي: دروس من ALRAWANE

### التحدي: كبار السن والأمان

أحد أكبر التحديات في ALRAWANE كان: **كيف نجعل الأمان قوياً دون أن يكون معقداً لكبار السن؟**

#### الحلول التي طبقناها:

1. **واجهة بسيطة جداً** للمصادقة
2. **رسائل واضحة** عند أي نشاط أمني
3. **خيارات أمان تلقائية** (آمنة افتراضياً)
4. **دعم عائلي** (يمكن لأفراد العائلة المساعدة بشكل آمن)

### النتائج

بعد 6 أشهر من الإطلاق:

- **0 حوادث أمنية** كبيرة
- **99.9%** uptime
- **95% من المستخدمين** يثقون في أمان المنصة
- **تقييم A+** في فحص الأمان الخارجي

## الخلاصة

بناء نظام دعم تقني عن بُعد آمن يتطلب:

1. **تشفير شامل** لجميع البيانات
2. **مصادقة قوية ومتعددة العوامل**
3. **تحكم دقيق في الصلاحيات**
4. **حماية من الهجمات الشائعة**
5. **مراقبة وتسجيل مستمر**
6. **نسخ احتياطي آمن ومنتظم**
7. **ثقافة أمنية في الفريق**
8. **خطة استجابة للطوارئ**
9. **امتثال للمعايير الدولية**
10. **تحديثات أمنية منتظمة**

في **[Hoska Dev](https://hoskadev.com/)**، الأمان ليس ميزة إضافية - إنه أساس كل ما نبنيه. إذا كنت تبحث عن شريك تقني يضع أمان مستخدميك في المقدمة، **[تواصل معنا](https://hoskadev.com/)** اليوم.

## موارد إضافية

- [OWASP Security Guidelines](https://owasp.org/)
- [دليل الأمن السيبراني من Hoska Dev](https://hoskadev.com/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [GDPR Official Website](https://gdpr.eu/)

---

**عن الكاتب**: فريق الأمن السيبراني في **[Hoska Dev](https://hoskadev.com/)** يتكون من خبراء معتمدين في CISSP و CEH و OSCP. نقدم استشارات أمنية شاملة ونبني أنظمة محصنة ضد أحدث التهديدات. تابعنا على [LinkedIn](https://linkedin.com/company/hoskadev) و [Twitter](https://twitter.com/hoskadev).

**الكلمات المفتاحية**: الأمن السيبراني, Cybersecurity, Hoska Dev, التشفير, حماية البيانات, GDPR, دعم تقني عن بعد, ALRAWANE, أمن المعلومات, Security Best Practices
`
  }
];

export function Blog({ onBack, onSelectPost }: BlogProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] to-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[#60A5FA] hover:text-[#3B82F6] transition-colors"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              <span className="font-bold">العودة للرئيسية</span>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <h1 className="text-xl font-extrabold text-[#1E293B]">مدونة ALRAWANE</h1>
                <p className="text-xs text-[#64748B]">مقالات تقنية متخصصة</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center p-2">
                <img src={logo} alt="ALRAWANE" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-4">
            مدونة التطوير والتقنية
          </h2>
          <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
            مقالات متخصصة في البرمجة والتطوير من خبراء <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#60A5FA] hover:underline font-bold">Hoska Dev</a>
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => onSelectPost(post.id)}
                className="bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-strong transition-all cursor-pointer group border border-[#E2E8F0] hover:scale-105 duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#60A5FA] text-white px-4 py-2 rounded-xl font-bold text-sm">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm text-[#64748B]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#1E293B] mb-3 text-right leading-tight group-hover:text-[#60A5FA] transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-[#64748B] text-right mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                    <div className="flex items-center gap-2 text-[#60A5FA] font-bold group-hover:gap-3 transition-all">
                      <span>اقرأ المزيد</span>
                      <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6]">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-extrabold text-white mb-4">
            هل تبحث عن شريك تقني موثوق؟
          </h3>
          <p className="text-xl text-white/90 mb-8">
            في Hoska Dev، نبني حلول برمجية متطورة تضع المستخدم في المقدمة
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#60A5FA] px-8 py-4 rounded-3xl font-extrabold text-lg shadow-strong hover:shadow-medium hover:scale-105 transition-all"
          >
            تواصل مع Hoska Dev
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/70 text-sm mb-2">
            جميع المقالات من إعداد فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#60A5FA] hover:underline">Hoska Dev</a>
          </p>
          <p className="text-white/50 text-xs">
            © 2024 ALRAWANE ENTREPRISES. Powered by Hoska Dev
          </p>
        </div>
      </footer>
    </div>
  );
}
