import { ArrowRight, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import logo from 'figma:asset/13c740b87f5db7aa7649829ceb183f72b040fab9.png';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { blogPosts } from './Blog';

interface BlogPostProps {
  postId: string;
  onBack: () => void;
}

export function BlogPost({ postId, onBack }: BlogPostProps) {
  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-4">المقال غير موجود</h2>
          <button
            onClick={onBack}
            className="bg-[#60A5FA] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#3B82F6] transition-all"
          >
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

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
              <span className="font-bold">العودة للمدونة</span>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <h1 className="text-xl font-extrabold text-[#1E293B]">ALRAWANE</h1>
                <p className="text-xs text-[#64748B]">المدونة التقنية</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center p-2">
                <img src={logo} alt="ALRAWANE" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image & Title */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <span className="inline-block bg-[#60A5FA]/10 text-[#60A5FA] px-4 py-2 rounded-xl font-bold text-sm mb-6">
            {post.category}
          </span>
          
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-6 text-right leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-[#64748B] mb-8">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime} قراءة</span>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-8">
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-auto"
            />
          </div>

          {/* Share Buttons */}
          <div className="flex items-center justify-end gap-3 pb-8 border-b border-[#E2E8F0]">
            <span className="text-[#64748B] font-medium">مشاركة:</span>
            <button className="w-10 h-10 rounded-xl bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2]/20 transition-all">
              <Facebook className="w-5 h-5" fill="currentColor" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-[#1DA1F2]/10 text-[#1DA1F2] flex items-center justify-center hover:bg-[#1DA1F2]/20 transition-all">
              <Twitter className="w-5 h-5" fill="currentColor" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center hover:bg-[#0A66C2]/20 transition-all">
              <Linkedin className="w-5 h-5" fill="currentColor" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-[#64748B]/10 text-[#64748B] flex items-center justify-center hover:bg-[#64748B]/20 transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none text-right article-content" dir="rtl">
          <div 
            className="text-[#1E293B] leading-relaxed"
            dangerouslySetInnerHTML={{ 
              __html: post.content
                .replace(/\n\n/g, '</p><p class="mb-6">')
                .replace(/^# (.*$)/gm, '<h1 class="text-4xl font-extrabold text-[#1E293B] mb-6 mt-12 text-right">$1</h1>')
                .replace(/^## (.*$)/gm, '<h2 class="text-3xl font-bold text-[#1E293B] mb-4 mt-10 text-right">$1</h2>')
                .replace(/^### (.*$)/gm, '<h3 class="text-2xl font-bold text-[#1E293B] mb-4 mt-8 text-right">$1</h3>')
                .replace(/\*\*\[(.*?)\]\((.*?)\)\*\*/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#60A5FA] hover:text-[#3B82F6] font-extrabold hover:underline transition-colors">$1</a>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#60A5FA] hover:text-[#3B82F6] font-bold hover:underline transition-colors">$1</a>')
                .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[#1E293B]">$1</strong>')
                .replace(/`([^`]+)`/g, '<code class="bg-[#F1F5F9] text-[#1E293B] px-2 py-1 rounded font-mono text-sm">$1</code>')
                .replace(/^- (.*$)/gm, '<li class="text-[#1E293B] leading-relaxed mr-6">$1</li>')
                .replace(/^---$/gm, '<hr class="border-t-2 border-[#E2E8F0] my-12" />')
                .replace(/<li/g, '<ul class="list-disc list-inside space-y-2 mb-6 text-right"><li')
                .replace(/<\/li>\n(?!<li)/g, '</li></ul>')
            }}
          />
        </div>

        {/* Author Section */}
        <div className="mt-16 p-8 bg-gradient-to-br from-[#C9DBBF]/20 to-[#BFDBD7]/20 rounded-3xl border border-[#C9DBBF]/30">
          <div className="text-right">
            <h3 className="text-2xl font-bold text-[#1E293B] mb-4">عن الكاتب</h3>
            <p className="text-[#64748B] leading-relaxed mb-6">
              فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#60A5FA] font-bold hover:underline">Hoska Dev</a> متخصص في تطوير حلول برمجية متطورة تضع المستخدم في المقدمة. نعمل مع شركات من مختلف الأحجام لبناء تطبيقات ومواقع تحدث فرقاً حقيقياً.
            </p>
            <div className="flex gap-4 justify-end">
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#60A5FA] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#3B82F6] transition-all shadow-soft hover:shadow-medium"
              >
                زيارة موقع Hoska Dev
              </a>
              <a
                href="https://linkedin.com/company/hoskadev"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#0A66C2] px-6 py-3 rounded-2xl font-bold hover:bg-[#F8FAFC] transition-all border-2 border-[#E2E8F0]"
              >
                تابعنا على LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-[#1E293B] mb-8 text-right">مقالات ذات صلة</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {blogPosts.filter(p => p.id !== postId).slice(0, 2).map((relatedPost) => (
              <div
                key={relatedPost.id}
                onClick={() => window.scrollTo(0, 0)}
                className="bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all cursor-pointer border border-[#E2E8F0] group"
              >
                <div className="relative h-40 overflow-hidden">
                  <ImageWithFallback
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-[#1E293B] mb-2 text-right line-clamp-2 group-hover:text-[#60A5FA] transition-colors">
                    {relatedPost.title}
                  </h4>
                  <p className="text-[#64748B] text-sm text-right line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-[#60A5FA] to-[#3B82F6] mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-extrabold text-white mb-4">
            هل استفدت من هذا المقال؟
          </h3>
          <p className="text-xl text-white/90 mb-8">
            تابع مدونتنا للحصول على المزيد من النصائح والإرشادات التقنية
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={onBack}
              className="bg-white text-[#60A5FA] px-8 py-4 rounded-3xl font-extrabold text-lg shadow-strong hover:shadow-medium hover:scale-105 transition-all"
            >
              تصفح المزيد من المقالات
            </button>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1E293B] text-white px-8 py-4 rounded-3xl font-extrabold text-lg shadow-strong hover:shadow-medium hover:scale-105 transition-all"
            >
              تواصل مع Hoska Dev
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-white/70 text-sm mb-2">
            مقال من إعداد فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-[#60A5FA] hover:underline">Hoska Dev</a>
          </p>
          <p className="text-white/50 text-xs">
            © 2024 ALRAWANE ENTREPRISES. Powered by Hoska Dev
          </p>
        </div>
      </footer>
    </div>
  );
}
