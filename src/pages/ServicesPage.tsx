import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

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

const mainServices = [
  {
    id: 'residential',
    tag: '最受欢迎',
    title: '住宅风水全套服务',
    subtitle: 'Residential Fengshui',
    desc: '从选房购房到室内布局，提供全方位住宅风水咨询，帮助您打造旺气十足的幸福家园。',
    price: '¥ 3,800 起',
    items: [
      '现场勘测与环境分析',
      '八卦方位精准测定',
      '室内布局优化建议',
      '色彩与装饰配置指导',
      '招财化煞方案设计',
      '书面报告与跟进服务',
    ],
    highlight: true,
  },
  {
    id: 'commercial',
    tag: '企业首选',
    title: '商业风水规划',
    subtitle: 'Commercial Fengshui',
    desc: '为企业、店铺和写字楼提供专业风水规划，优化商业气场，助力业务腾飞。',
    price: '¥ 8,800 起',
    items: [
      '选址风水评估',
      '门面与招牌风水',
      '办公区域布局规划',
      '财位与旺气布置',
      '老板室独立风水设计',
      '季度复查服务',
    ],
    highlight: false,
  },
  {
    id: 'consultation',
    tag: '入门推荐',
    title: '在线风水咨询',
    subtitle: 'Online Consultation',
    desc: '通过视频与图片远程咨询，随时随地享受专业风水指导，性价比高，见效快。',
    price: '¥ 680 起',
    items: [
      '视频远程勘测（60分钟）',
      '基础方位分析报告',
      '三处化煞建议',
      '吉日选择指导',
      '电话后续答疑服务',
    ],
    highlight: false,
  },
];

const courses = [
  {
    level: '初级',
    levelEn: 'Beginner',
    name: '风水入门班',
    duration: '4周 · 每周3课时',
    price: '¥ 2,800',
    desc: '从零开始学习风水基础知识，掌握阴阳五行、八卦基础，了解风水发展历史。',
    topics: ['阴阳五行基础', '八卦入门', '罗盘认知', '基本方位判断'],
  },
  {
    level: '中级',
    levelEn: 'Intermediate',
    name: '实用风水研习班',
    duration: '8周 · 每周4课时',
    price: '¥ 5,800',
    desc: '深入学习各门派风水理论，能够独立进行住宅与办公室的基本风水勘测。',
    topics: ['形势派深入', '理气派精讲', '住宅风水实操', '案例分析20+'],
  },
  {
    level: '高级',
    levelEn: 'Advanced',
    name: '专业风水认证班',
    duration: '16周 · 全日制',
    price: '¥ 15,800',
    desc: '系统掌握专业风水知识与实战技能，课程结束后颁发国家认可的风水师证书。',
    topics: ['玄空飞星精讲', '八宅明镜', '命理与风水结合', '实地勘测带教'],
  },
];

const addons = [
  { name: '风水文化讲座', desc: '企业内训或个人讲座', price: '¥ 3,000/场' },
  { name: '吉日吉时选择', desc: '婚嫁、开业、搬迁择日', price: '¥ 380/次' },
  { name: '风水物品选配', desc: '根据命理推荐专属开光宝物', price: '¥ 1,200 起' },
  { name: '年度风水顾问', desc: '全年运势跟踪与调整服务', price: '¥ 12,000/年' },
];

export default function ServicesPage() {
  useReveal();

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-ink-900 overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div className="text-gold-500 text-xs tracking-[0.4em] mb-4 uppercase">Services · 产品服务</div>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-medium mb-6">
            全方位风水服务
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            无论是居家风水、商业布局还是专业学习，龙脉风水均可为您量身定制专属方案
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="section-subtitle mb-3">Fengshui Consulting · 风水咨询</div>
            <h2 className="section-title">专业咨询服务</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mainServices.map((svc) => (
              <div
                key={svc.id}
                className={`reveal border p-8 relative ${
                  svc.highlight
                    ? 'border-gold-400 shadow-xl shadow-gold-100'
                    : 'border-ink-100 hover:border-gold-300 hover:shadow-md'
                } transition-all`}
              >
                {svc.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-600 text-white text-xs px-4 py-1 tracking-wider">
                    {svc.tag}
                  </div>
                )}
                {!svc.highlight && (
                  <div className="text-xs text-gold-600 mb-2 tracking-wider">{svc.tag}</div>
                )}
                <div className="text-xs text-ink-400 tracking-widest mb-2 uppercase">{svc.subtitle}</div>
                <h3 className="font-serif text-xl text-ink-800 mb-3 font-medium">{svc.title}</h3>
                <div className="w-8 h-px bg-gold-400 mb-4"></div>
                <p className="text-ink-500 text-sm leading-relaxed mb-6">{svc.desc}</p>
                <div className="text-2xl font-serif text-dragon-600 mb-6">{svc.price}</div>
                <ul className="space-y-2 mb-8">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-ink-600">
                      <Check size={14} className="text-gold-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={svc.highlight ? 'btn-gold w-full justify-center' : 'btn-outline w-full justify-center'}
                >
                  立即预约
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20 bg-ink-50 pattern-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="section-subtitle mb-3">Education · 风水教育</div>
            <h2 className="section-title">专业培训课程</h2>
            <p className="text-ink-500 mt-4 max-w-xl mx-auto text-sm">
              从入门到专业认证，系统化课程帮助您成为真正的风水师
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.level} className="bg-white border border-ink-100 overflow-hidden reveal hover:shadow-lg transition-shadow">
                <div className={`py-4 px-6 text-center ${
                  course.level === '高级' ? 'bg-ink-800' : course.level === '中级' ? 'bg-dragon-600' : 'bg-gold-600'
                }`}>
                  <div className="text-white/70 text-xs tracking-widest mb-1">{course.levelEn}</div>
                  <div className="text-white font-serif text-xl">{course.level}</div>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-xl text-ink-800 mb-2">{course.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-ink-400">{course.duration}</span>
                    <span className="font-serif text-lg text-dragon-600">{course.price}</span>
                  </div>
                  <div className="w-6 h-px bg-gold-400 mb-4"></div>
                  <p className="text-ink-500 text-sm leading-relaxed mb-5">{course.desc}</p>
                  <div className="space-y-1.5 mb-6">
                    {course.topics.map((t) => (
                      <div key={t} className="flex items-center gap-2 text-xs text-ink-600">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0"></span>
                        {t}
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="btn-outline w-full justify-center text-xs">
                    了解课程 <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="section-subtitle mb-3">Add-ons · 增值服务</div>
            <h2 className="section-title">增值服务项目</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon) => (
              <div key={addon.name} className="reveal border border-ink-100 p-6 hover:border-gold-400 hover:shadow-md transition-all group cursor-pointer">
                <h4 className="font-serif text-lg text-ink-800 mb-2 group-hover:text-dragon-600 transition-colors">
                  {addon.name}
                </h4>
                <p className="text-ink-400 text-xs mb-4">{addon.desc}</p>
                <div className="font-serif text-xl text-gold-600">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dragon-700">
        <div className="max-w-4xl mx-auto px-6 text-center reveal">
          <h2 className="font-serif text-3xl text-white mb-4">不知从何选起？</h2>
          <p className="text-white/70 mb-8">联系我们，专业顾问将根据您的需求为您推荐最合适的服务方案</p>
          <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
            免费咨询 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
