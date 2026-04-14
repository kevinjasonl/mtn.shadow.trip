import { Link } from 'react-router-dom';
import { Heart, Globe, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Jason's Travel Blog</h3>
            <p className="text-sm leading-relaxed">
              用脚步丈量世界，用文字记录旅途。<br />
              分享真实的旅行故事与实用攻略。
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a href="#" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-600 transition flex items-center justify-center">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-600 transition flex items-center justify-center">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-stone-800 hover:bg-emerald-600 transition flex items-center justify-center">
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">快速导航</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: '全部文章' },
                { to: '/tags', label: '标签分类' },
                { to: '/about', label: '关于博主' },
              ].map(item => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-white hover:underline transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags preview */}
          <div>
            <h4 className="text-white font-semibold mb-4">热门目的地</h4>
            <div className="flex flex-wrap gap-2 text-xs">
              {['冰岛', '日本', '摩洛哥', '云南', '葡萄牙', '巴塔哥尼亚', '北欧', '南美'].map(tag => (
                <Link
                  key={tag}
                  to={`/tags/${encodeURIComponent(tag)}`}
                  className="px-2.5 py-1 rounded-full bg-stone-800 hover:bg-stone-700 transition text-stone-300 hover:text-white"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs gap-3">
          <p>© 2025 jason.trip · All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-400" /> and wanderlust
          </p>
        </div>
      </div>
    </footer>
  );
}
