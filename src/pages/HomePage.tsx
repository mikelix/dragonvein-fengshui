import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, BookOpen, Users, ChevronDown } from 'lucide-react';

// Scroll reveal hook
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const services = [
  {
    icon: '🏠',
    iconSvg: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="4" y="20" width="40" height="24" rx="1" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <path d="M2 22 L24 4 L46 22" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <rect x="18" y="32" width="12" height="12" stroke="#c9a076" strokeWidth="1.2" fill="none"/>
        <circle cx="24" cy="20" r="3" stroke="#8B6914" strokeWidth="1" fill="none"/>
        <line x1="24" y1="10" x2="24" y2="17" stroke="#8B6914" strokeWidth="0.8"/>
      </svg>
    ),
    title: '住宅风水分析',
    desc: '以传统八卦理论为基础，科学分析住宅方位、布局与五行能量，打造和谐居家环境。',
  },
  {
    icon: '🏢',
    iconSvg: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="8" y="8" width="32" height="36" rx="1" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <rect x="14" y="14" width="6" height="6" stroke="#8B6914" strokeWidth="1" fill="none"/>
        <rect x="28" y="14" width="6" height="6" stroke="#8B6914" strokeWidth="1" fill="none"/>
        <rect x="14" y="26" width="6" height="6" stroke="#8B6914" strokeWidth="1" fill="none"/>
        <rect x="28" y="26" width="6" height="6" stroke="#8B6914" strokeWidth="1" fill="none"/>
        <rect x="18" y="36" width="12" height="8" stroke="#c9a076" strokeWidth="1.2" fill="none"/>
      </svg>
    ),
    title: '商业风水规划',
    desc: '为企业提供选址、内部布局及装修风水建议，优化商业气场，助力事业腾飞。',
  },
  {
    icon: '📚',
    iconSvg: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="8" y="6" width="26" height="36" rx="1" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <line x1="14" y1="16" x2="28" y2="16" stroke="#8B6914" strokeWidth="1"/>
        <line x1="14" y1="22" x2="28" y2="22" stroke="#8B6914" strokeWidth="1"/>
        <line x1="14" y1="28" x2="22" y2="28" stroke="#8B6914" strokeWidth="1"/>
        <circle cx="34" cy="36" r="8" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <path d="M30 36 L34 32 L38 36" stroke="#c9a076" strokeWidth="1.2" fill="none"/>
        <line x1="34" y1="32" x2="34" y2="42" stroke="#c9a076" strokeWidth="1.2"/>
      </svg>
    ),
    title: '风水教育培训',
    desc: '系统传授传统风水知识与现代应用，开设初级到高级课程，培养专业风水人才。',
  },
  {
    icon: '🔮',
    iconSvg: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <circle cx="24" cy="24" r="16" stroke="#c9a076" strokeWidth="1.5" fill="none"/>
        <circle cx="24" cy="24" r="8" stroke="#8B6914" strokeWidth="1" fill="none" strokeDasharray="3 2"/>
        <circle cx="24" cy="24" r="3" fill="#c9a076"/>
        <line x1="24" y1="8" x2="24" y2="16" stroke="#c9a076" strokeWidth="1.5"/>
        <line x1="24" y1="32" x2="24" y2="40" stroke="#c9a076" strokeWidth="1.5"/>
        <line x1="8" y1="24" x2="16" y2="24" stroke="#c9a076" strokeWidth="1.5"/>
        <line x1="32" y1="24" x2="40" y2="24" stroke="#c9a076" strokeWidth="1.5"/>
      </svg>
    ),
    title: '个人运势分析',
    desc: '结合生辰八字、面相手相与风水环境，全方位解析个人运势，提供趋吉避凶指引。',
  },
];

const stats = [
  { num: '30+', label: '年行业经验' },
  { num: '10,000+', label: '服务客户' },
  { num: '98%', label: '客户满意度' },
  { num: '50+', label: '认证专家' },
];

const testimonials = [
  {
    name: '王先生',
    title: '企业家',
    content: '经过龙脉风水团队对我公司的全面规划，公司业绩在半年内提升了40%。专业、严谨、让我彻底信服。',
  },
  {
    name: '李女士',
    title: '房产投资者',
    content: '选择住宅时找到了龙脉风水，他们的建议帮助我避免了几个风水不好的房子，最终购置的新家令全家生活顺遂。',
  },
  {
    name: '张总',
    title: '连锁餐饮老板',
    content: '三家门店开业前均邀请龙脉风水团队规划，开业后生意兴旺，顾客络绎不绝，非常感谢！',
  },
];

export default function HomePage() {
  useReveal();

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-900">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-dragon-900 opacity-95"></div>

        {/* Decorative circles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-gold-800/20 rounded-full animate-float"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-gold-700/20 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-gold-600/30 rounded-full"></div>
          {/* Taichi symbol */}
          <svg
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 w-96 h-96"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="96" fill="#c9a076"/>
            <path d="M100 4 A48 48 0 0 1 100 100 A48 48 0 0 0 100 196 A96 96 0 0 1 100 4Z" fill="#1c1917"/>
            <circle cx="100" cy="52" r="24" fill="#1c1917"/>
            <circle cx="100" cy="148" r="24" fill="#c9a076"/>
            <circle cx="100" cy="52" r="8" fill="#c9a076"/>
            <circle cx="100" cy="148" r="8" fill="#1c1917"/>
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in">
          <div className="text-gold-500 text-xs tracking-[0.4em] mb-6 uppercase font-medium">
            DragonVein Fengshui · 龙脉风水
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-medium text-white mb-6 leading-tight">
            天地人和
            <br />
            <span className="text-gold-400">趋吉避凶</span>
          </h1>
          <div className="w-20 h-px bg-gold-600 mx-auto mb-6"></div>
          <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
            传承千年风水智慧，融合现代科学视角
            <br />
            为您的居家、事业与人生提供专业风水指引
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-gold text-base px-10 py-4 tracking-widest">
              预约免费咨询
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="btn-outline border-white/50 text-white hover:bg-white/10 hover:border-white text-base px-10 py-4 tracking-widest"
            >
              了解更多
            </Link>
          </div>
        </div>

        {/* Scroll down */}
        <a
          href="#services"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold-400 transition-colors animate-bounce"
        >
          <ChevronDown size={24} />
        </a>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-dragon-600 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-medium text-white mb-1">{s.num}</div>
                <div className="text-gold-200 text-xs tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-24 bg-white pattern-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <div className="section-subtitle mb-3">Our Services · 服务项目</div>
            <h2 className="section-title mb-4">专业风水服务</h2>
            <div className="divider-ornament max-w-xs mx-auto">
              <span className="text-gold-500 text-lg">☯</span>
            </div>
            <p className="text-ink-500 max-w-2xl mx-auto leading-relaxed">
              融合传统智慧与现代理念，提供全方位风水咨询与教育培训服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <div key={i} className="card-service reveal">
                <div className="mb-5 text-gold-600 group-hover:scale-110 transition-transform">
                  {svc.iconSvg}
                </div>
                <h3 className="font-serif text-xl font-medium text-ink-800 mb-3 group-hover:text-dragon-600 transition-colors">
                  {svc.title}
                </h3>
                <div className="w-8 h-px bg-gold-400 mb-3"></div>
                <p className="text-ink-500 text-sm leading-relaxed">{svc.desc}</p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1 text-gold-600 text-xs tracking-wider hover:gap-2 transition-all"
                >
                  了解详情 <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-24 bg-ink-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image side */}
            <div className="reveal relative">
              <div className="bg-gradient-to-br from-dragon-700 to-ink-800 aspect-[4/5] rounded-sm flex items-center justify-center border-ornament overflow-hidden">
                <div className="text-center text-white p-12">
                  {/* Bagua pattern */}
                  <svg viewBox="0 0 200 200" fill="none" className="w-48 h-48 mx-auto mb-6 opacity-80">
                    <circle cx="100" cy="100" r="90" stroke="#c9a076" strokeWidth="1"/>
                    <circle cx="100" cy="100" r="60" stroke="#c9a076" strokeWidth="0.5" strokeDasharray="4 3"/>
                    <circle cx="100" cy="100" r="30" stroke="#c9a076" strokeWidth="1"/>
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                      const rad = (angle * Math.PI) / 180;
                      const x = 100 + 75 * Math.sin(rad);
                      const y = 100 - 75 * Math.cos(rad);
                      return (
                        <g key={i} transform={`translate(${x},${y}) rotate(${angle})`}>
                          <line x1="-8" y1="-2" x2="8" y2="-2" stroke="#c9a076" strokeWidth="1.5"/>
                          <line x1="-8" y1="1" x2="2" y2="1" stroke="#c9a076" strokeWidth="1.5"/>
                          <line x1="5" y1="1" x2="8" y2="1" stroke="#c9a076" strokeWidth="1.5"/>
                          <line x1="-8" y1="4" x2="8" y2="4" stroke="#c9a076" strokeWidth="1.5"/>
                        </g>
                      );
                    })}
                    <circle cx="100" cy="100" r="20" fill="#c9a076" opacity="0.4"/>
                    <path
                      d="M100 80 A10 10 0 0 1 100 100 A10 10 0 0 0 100 120 A20 20 0 0 1 100 80Z"
                      fill="#1c1917"
                      opacity="0.6"
                    />
                    <circle cx="100" cy="90" r="4" fill="#c9a076"/>
                    <circle cx="100" cy="110" r="4" fill="#1c1917" opacity="0.8"/>
                  </svg>
                  <div className="font-serif text-2xl text-gold-300 tracking-widest">八卦定位</div>
                  <div className="text-gold-500 text-xs tracking-[0.3em] mt-2">BAGUA · 风水罗盘</div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gold-600 text-white p-5 shadow-xl">
                <div className="font-serif text-3xl font-medium">30+</div>
                <div className="text-xs tracking-wider mt-1">年专业经验</div>
              </div>
            </div>

            {/* Text side */}
            <div className="reveal">
              <div className="section-subtitle mb-3">About Us · 关于我们</div>
              <h2 className="section-title mb-4">
                传承千年智慧
                <br />
                守护现代生活
              </h2>
              <div className="divider-ornament max-w-xs mb-6">
                <span className="text-gold-500 text-lg">龍</span>
              </div>
              <p className="text-ink-500 leading-relaxed mb-5">
                龙脉风水创立于1994年，由国家级风水大师张明德先生主持。三十余年来，我们秉承"天人合一"的哲学理念，将传统风水学与现代科学相融合，服务客户逾万户。
              </p>
              <p className="text-ink-500 leading-relaxed mb-8">
                我们的团队汇聚了来自国内顶尖的风水师、建筑设计师和心理学家，以科学严谨的态度为每位客户提供个性化解决方案。
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Star, text: '国家级风水认证' },
                  { icon: Award, text: '行业最高荣誉奖' },
                  { icon: BookOpen, text: '出版专著10余部' },
                  { icon: Users, text: '专家团队50余人' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-ink-600">
                    <Icon size={16} className="text-gold-600 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-primary">
                了解更多
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PHILOSOPHY ===== */}
      <section className="py-24 bg-ink-800 relative overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 reveal">
            <div className="text-gold-500 text-xs tracking-[0.4em] mb-3 uppercase">Philosophy · 理念</div>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">风水核心理念</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { symbol: '天', title: '天时', desc: '顺应自然时序，把握宇宙运行规律，选择最佳时机趋吉避凶。' },
              { symbol: '地', title: '地利', desc: '分析地理形势与磁场能量，寻找适宜居住与经营的吉祥宝地。' },
              { symbol: '人', title: '人和', desc: '结合个人八字与居所能量，实现人与环境的和谐统一。' },
            ].map((item) => (
              <div key={item.title} className="text-center reveal group">
                <div className="w-20 h-20 border border-gold-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-gold-400 transition-colors">
                  <span className="font-serif text-3xl text-gold-500">{item.symbol}</span>
                </div>
                <h3 className="font-serif text-xl text-white mb-3">{item.title}</h3>
                <p className="text-ink-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <div className="section-subtitle mb-3">Testimonials · 客户见证</div>
            <h2 className="section-title">客户真实评价</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-ink-50 p-8 reveal border-l-2 border-gold-500">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill="#c9a076" stroke="none" className="text-gold-500" />
                  ))}
                </div>
                <p className="text-ink-600 text-sm leading-relaxed mb-6 italic">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold-600 rounded-full flex items-center justify-center text-white font-serif text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-ink-800 text-sm">{t.name}</div>
                    <div className="text-gold-600 text-xs">{t.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 bg-gradient-to-r from-dragon-700 to-dragon-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 pattern-bg"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 reveal">
          <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-4">
            开启您的风水之旅
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            立即预约免费咨询，让专业风水师为您解析命运密码
          </p>
          <Link
            to="/contact"
            className="btn-gold text-base px-12 py-4 tracking-widest inline-flex items-center gap-2"
          >
            免费预约咨询
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
} 
