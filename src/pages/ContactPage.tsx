import { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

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

const contactInfo = [
  { icon: MapPin, label: '公司地址', value: '北京市东城区风水文化广场 88号，龙脉风水大厦 5层' },
  { icon: Phone, label: '咨询热线', value: '+86 400-888-8888' },
  { icon: Mail, label: '电子邮箱', value: 'info@dragonvein.com' },
  { icon: Clock, label: '服务时间', value: '周一至周日 09:00 - 18:00（节假日正常服务）' },
];

const serviceTypes = [
  '住宅风水分析', '商业风水规划', '在线风水咨询',
  '个人运势分析', '风水课程咨询', '其他'
];

export default function ContactPage() {
  useReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-ink-900 overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div className="text-gold-500 text-xs tracking-[0.4em] mb-4 uppercase">Contact Us · 联系我们</div>
          <h1 className="font-serif text-5xl md:text-6xl text-white font-medium mb-6">
            与我们取得联系
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            无论您有任何问题或需要专业咨询，我们的团队随时为您服务
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 reveal">
              <div className="section-subtitle mb-3">Get in Touch · 联系方式</div>
              <h2 className="section-title mb-6">联系信息</h2>
              <div className="w-10 h-px bg-gold-500 mb-8"></div>
              <div className="space-y-7">
                {contactInfo.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-gold-50 border border-gold-200 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-gold-600" />
                    </div>
                    <div>
                      <div className="text-xs text-ink-400 tracking-wider mb-1">{label}</div>
                      <div className="text-ink-700 text-sm leading-relaxed">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* WeChat QR placeholder */}
              <div className="mt-10 p-6 bg-ink-50 border border-ink-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">V</span>
                  </div>
                  <span className="text-sm font-medium text-ink-700">微信扫码咨询</span>
                </div>
                <div className="w-28 h-28 bg-white border border-ink-100 mx-auto flex items-center justify-center">
                  {/* QR code placeholder */}
                  <svg viewBox="0 0 80 80" fill="none" className="w-24 h-24">
                    <rect x="4" y="4" width="28" height="28" rx="2" stroke="#1c1917" strokeWidth="2" fill="none"/>
                    <rect x="10" y="10" width="16" height="16" fill="#1c1917"/>
                    <rect x="48" y="4" width="28" height="28" rx="2" stroke="#1c1917" strokeWidth="2" fill="none"/>
                    <rect x="54" y="10" width="16" height="16" fill="#1c1917"/>
                    <rect x="4" y="48" width="28" height="28" rx="2" stroke="#1c1917" strokeWidth="2" fill="none"/>
                    <rect x="10" y="54" width="16" height="16" fill="#1c1917"/>
                    <rect x="48" y="48" width="8" height="8" fill="#1c1917"/>
                    <rect x="60" y="48" width="8" height="8" fill="#1c1917"/>
                    <rect x="48" y="60" width="8" height="8" fill="#1c1917"/>
                    <rect x="60" y="60" width="8" height="8" fill="#1c1917"/>
                  </svg>
                </div>
                <p className="text-xs text-ink-400 text-center mt-2">微信号：DragonVein88</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 reveal">
              <div className="section-subtitle mb-3">Book Consultation · 预约咨询</div>
              <h2 className="section-title mb-6">预约专业咨询</h2>
              <div className="w-10 h-px bg-gold-500 mb-8"></div>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 p-10 text-center">
                  <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
                  <h3 className="font-serif text-2xl text-ink-800 mb-2">提交成功！</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">
                    感谢您的预约，我们的专业顾问将在24小时内与您联系。<br/>
                    届时请保持电话畅通。
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', service: '', message: '' }); }}
                    className="mt-6 btn-outline text-sm"
                  >
                    再次提交
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-ink-500 tracking-wider mb-2">您的姓名 *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="请输入您的姓名"
                        className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors bg-ink-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-ink-500 tracking-wider mb-2">联系电话 *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="请输入手机号码"
                        className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors bg-ink-50 focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-ink-500 tracking-wider mb-2">电子邮箱</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="请输入电子邮箱（选填）"
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors bg-ink-50 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-ink-500 tracking-wider mb-2">咨询服务 *</label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors bg-ink-50 focus:bg-white appearance-none"
                    >
                      <option value="">请选择咨询类型</option>
                      {serviceTypes.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-ink-500 tracking-wider mb-2">详细描述</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="请简要描述您的需求，以便我们为您安排最合适的顾问..."
                      className="w-full border border-ink-200 px-4 py-3 text-sm focus:outline-none focus:border-gold-500 transition-colors bg-ink-50 focus:bg-white resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-gold w-full justify-center text-sm tracking-widest py-4">
                    <Send size={15} />
                    提交预约申请
                  </button>
                  <p className="text-xs text-ink-400 text-center">
                    提交后我们将在24小时内回复，您的个人信息将严格保密
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-ink-50 pattern-bg">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <div className="section-subtitle mb-3">FAQ · 常见问题</div>
            <h2 className="section-title">您可能想了解的问题</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: '风水咨询需要提前多久预约？',
                a: '一般建议提前3-7个工作日预约，高峰期（如春节前后、新居入伙前）建议提前2-4周预约，以确保安排到最合适的风水师。',
              },
              {
                q: '在线咨询和现场咨询有什么区别？',
                a: '现场咨询更为全面准确，风水师可以亲身感受环境气场；在线咨询则通过视频和图片进行，适合距离较远或时间紧张的客户，费用相对较低。',
              },
              {
                q: '风水改造后多久能见效？',
                a: '效果因个人和环境情况不同而有差异。一般而言，明显的改变通常在调整后的1-3个月内逐渐显现，部分客户在数周内便能感受到积极变化。',
              },
              {
                q: '课程结束后可以获得什么证书？',
                a: '完成专业认证班课程并通过考核的学员将获得由中国风水协会颁发的"注册风水师"证书，该证书在国内外具有广泛认可度。',
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-ink-100 p-6 reveal">
                <h4 className="font-serif text-base text-ink-800 mb-3 flex items-start gap-3">
                  <span className="text-gold-600 font-medium shrink-0">Q.</span>
                  {item.q}
                </h4>
                <p className="text-ink-500 text-sm leading-relaxed pl-6">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
