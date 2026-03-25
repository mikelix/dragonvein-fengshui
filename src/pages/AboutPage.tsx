import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Users, Globe } from 'lucide-react';

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const team = [
  {
    name: '张明德',
    title: '创始人 & 首席风水师',
    exp: '35年经验',
    desc: '国家风水协会荣誉会长，出版风水专著12部，为数千家企业及个人提供过专业服务。',
  },
  {
    name: '李慧玲',
    title: '高级风水顾问',
    exp: '20年经验',
    desc: '专注住宅风水与室内设计结合，将风水美学融入现代家居，服务高端客群。',
  },
  {
    name: '王建国',
    title: '商业风水总监',
    exp: '18年经验',
    desc: '曾为国内外500强企业提供风水规划，擅长大型商业项目及写字楼风水布局。',
  },
  {
    name: '陈晓芸',
    title: '风水教育主任',
    exp: '15年经验',
    desc: '主导公司教育体系建设，课程体系覆盖初级到专业级，培养学员逾千人。',
  },
];

const timeline = [
  { year: '1994', event: '龙脉风水正式创立，立足北京，开始专业风水咨询服务。' },
  { year: '2000', event: '成立风水教育部门，开始系统性风水课程培训。' },
  { year: '2008', event: '扩展至全国20个城市，建立完善的服务网络。' },
  { year: '2015', event: '推出线上风水咨询平台，服务全球华人客户。' },
  { year: '2020', event: '荣获"中国最具影响力风水机构"称号，行业口碑第一。' },
  { year: '2024', event: '持续创新，将AI技术融入风水分析，开创智慧风水新时代。' },
];

const values = [
  {
    icon: Award,
    title: '专业严谨',
    desc: '每一次咨询，我们都以最严谨的态度，综合运用传统理论与现代分析方法。',
  },
  {
    icon: BookOpen,
    title: '传承创新',
    desc: '尊重传统风水文化，同时勇于创新，将古老智慧与现代生活场景完美融合。',
  },
  {
    icon: Users,
    title: '以客为本',
    desc: '理解每位客户的独特需求，提供个性化、可落地的风水解决方案。',
  },
  {
    icon: Globe,
    title: '影响深远',
    desc: '致力于将风水文化推广至全球，让更多人受益于这门古老智慧。',
  },
];

export default function AboutPage() {
  useReveal();

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-ink-800 overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-5"></div>
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10">
          <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
            <circle cx="300" cy="200" r="180" stroke="#c9a076" strokeWidth="1"/>
            <circle cx="300" cy="200" r="120" stroke="#c9a076" strokeWidth="0.5"/>
            <circle cx="300" cy="200" r="60" stroke="#c9a076" strokeWidth="1"/>
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="text-gold-500 text-xs tracking-[0.4em] mb-4 uppercase">About Us · 关于我们</div>
            <h1 className="font-serif text-5xl md:text-6xl text-white font-medium mb-6 leading-tight">
              传承智慧
              <br />
              <span className="text-gold-400">引领未来</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl">
              龙脉风水成立于1994年，是中国权威的风水咨询与教育机构。三十余年来，我们坚守传统、开拓创新，用专业服务赢得万千客户的信赖。
            </p>
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
              联系我们 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <div className="section-subtitle mb-3">Mission · 使命</div>
              <h2 className="section-title mb-4">我们的使命与愿景</h2>
              <div className="w-12 h-px bg-gold-500 mb-6"></div>
              <p className="text-ink-500 leading-relaxed mb-4">
                我们的使命是传承和弘扬中国传统风水文化，用科学的方法诠释千年智慧，帮助现代人在居住、工作和生活的方方面面获得和谐与繁荣。
              </p>
              <p className="text-ink-500 leading-relaxed mb-4">
                我们相信，风水不仅是一门关于环境能量的古老学问，更是一种关于如何顺应自然、优化生活空间的生活哲学。
              </p>
              <p className="text-ink-500 leading-relaxed">
                我们的愿景是成为全球华人社区最受信赖的风水文化传播者与实践者，让风水智慧造福更多人的生活。
              </p>
            </div>
            <div className="reveal">
              <div className="grid grid-cols-2 gap-4">
                {values.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="bg-ink-50 p-6 hover:bg-gold-50 transition-colors group">
                    <Icon size={24} className="text-gold-600 mb-4 group-hover:scale-110 transition-transform" />
                    <h4 className="font-serif text-lg text-ink-800 mb-2">{title}</h4>
                    <p className="text-ink-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-ink-50 pattern-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <div className="section-subtitle mb-3">History · 发展历程</div>
            <h2 className="section-title">三十年风雨历程</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gold-300 hidden md:block"></div>
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={item.year} className={`flex flex-col md:flex-row gap-6 items-start md:items-center reveal ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="text-gold-600 font-serif text-2xl font-medium mb-1">{item.year}</div>
                    <p className="text-ink-600 text-sm leading-relaxed">{item.event}</p>
                  </div>
                  <div className="hidden md:flex w-8 h-8 bg-gold-600 rounded-full border-4 border-white shadow-md items-center justify-center shrink-0 z-10">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <div className="section-subtitle mb-3">Our Team · 专家团队</div>
            <h2 className="section-title">资深风水专家</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="reveal group text-center">
                <div className="w-28 h-28 bg-gradient-to-br from-dragon-600 to-ink-700 rounded-full mx-auto mb-5 flex items-center justify-center border-4 border-gold-100 group-hover:border-gold-400 transition-colors">
                  <span className="font-serif text-3xl text-gold-300">{member.name[0]}</span>
                </div>
                <div className="text-gold-600 text-xs mb-1">{member.exp}</div>
                <h4 className="font-serif text-lg text-ink-800 mb-1">{member.name}</h4>
                <div className="text-xs text-ink-400 mb-3 tracking-wide">{member.title}</div>
                <div className="w-8 h-px bg-gold-400 mx-auto mb-3"></div>
                <p className="text-ink-500 text-xs leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dragon-700">
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <h2 className="font-serif text-3xl text-white mb-4">携手龙脉风水，共创美好未来</h2>
          <p className="text-white/70 mb-8">立即联系我们，开启您的风水咨询之旅</p>
          <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
            预约咨询 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
