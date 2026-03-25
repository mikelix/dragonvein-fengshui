import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-serif text-2xl font-medium text-gold-400 mb-1">龙脉风水</div>
            <div className="text-xs tracking-[0.2em] text-gold-600 mb-4">DragonVein Fengshui</div>
            <div className="w-12 h-px bg-gold-600 mb-4"></div>
            <p className="text-ink-300 text-sm leading-relaxed">
              传承千年风水智慧，融合现代科学理念，为您的居家与事业提供专业的风水分析与指导。
            </p>
            <div className="flex gap-4 mt-6">
              {/* Social icons */}
              {['微信', '微博', '抖音'].map((s) => (
                <div key={s} className="w-8 h-8 border border-ink-600 flex items-center justify-center text-ink-400 hover:border-gold-500 hover:text-gold-400 cursor-pointer transition-colors text-xs">
                  {s[0]}
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-sm tracking-[0.15em] text-gold-400 mb-5 uppercase">服务项目</h4>
            <ul className="space-y-2.5 text-sm text-ink-400">
              {['住宅风水分析', '商业风水规划', '办公室风水', '个人运势分析', '风水教育课程', '在线风水咨询'].map(s => (
                <li key={s}><Link to="/services" className="hover:text-gold-400 transition-colors">{s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm tracking-[0.15em] text-gold-400 mb-5 uppercase">快速导航</h4>
            <ul className="space-y-2.5 text-sm text-ink-400">
              {[
                { label: '关于我们', path: '/about' },
                { label: '产品服务', path: '/services' },
                { label: '联系我们', path: '/contact' },
                { label: '预约咨询', path: '/contact' },
              ].map(item => (
                <li key={item.label}><Link to={item.path} className="hover:text-gold-400 transition-colors">{item.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-sm tracking-[0.15em] text-gold-400 mb-5 uppercase">联系方式</h4>
            <ul className="space-y-3 text-sm text-ink-400">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold-600 mt-0.5 shrink-0" />
                <span>北京市东城区风水文化广场 88号</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-gold-600 shrink-0" />
                <span>+86 400-888-8888</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold-600 shrink-0" />
                <span>info@dragonvein.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-gold-600 mt-0.5 shrink-0" />
                <span>周一至周日 09:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ink-700">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-ink-500 text-xs tracking-wider">
            © 2024 龙脉风水 DragonVein Fengshui. 保留所有权利。
          </p>
          <div className="flex gap-5 text-xs text-ink-500">
            <span className="hover:text-gold-400 cursor-pointer transition-colors">隐私政策</span>
            <span className="hover:text-gold-400 cursor-pointer transition-colors">服务条款</span>
            <span className="hover:text-gold-400 cursor-pointer transition-colors">网站地图</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
