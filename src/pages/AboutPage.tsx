import { MapPin, Camera, Backpack, Globe2, Mail, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { articles, getAllTags } from '../data/articles';

export default function AboutPage() {
  const allTags = getAllTags();
  const topTags = allTags.sort((a, b) => b.count - a.count).slice(0, 8);

  const stats = [
    { label: '游记文章', value: `${articles.length}+`, icon: Camera, color: 'text-emerald-600 bg-emerald-50' },
    { label: '国家地区', value: '20+', icon: Globe2, color: 'text-sky-600 bg-sky-50' },
    { label: '旅行天数', value: '300+', icon: Backpack, color: 'text-amber-600 bg-amber-50' },
    { label: '拍摄照片', value: '10K+', icon: Camera, color: 'text-rose-600 bg-rose-50' },
  ];

  const destinations = [
    { region: '亚洲', places: ['日本', '泰国', '印度', '尼泊尔', '越南', '印度尼西亚'] },
    { region: '欧洲', places: ['冰岛', '葡萄牙', '西班牙', '意大利', '挪威', '荷兰'] },
    { region: '非洲 & 中东', places: ['摩洛哥', '埃及', '约旦', '坦桑尼亚'] },
    { region: '美洲', places: ['秘鲁', '智利', '阿根廷', '美国', '墨西哥'] },
    { region: '国内', places: ['云南', '西藏', '新疆', '四川', '甘肃', '广西'] },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">

      {/* Profile Section */}
      <div className="bg-gradient-to-br from-emerald-900 via-teal-800 to-stone-900 rounded-3xl text-white p-8 sm:p-12 mb-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-teal-400 blur-3xl" />
        </div>
        <div className="relative flex flex-col sm:flex-row gap-8 items-center sm:items-start">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center">
              <span className="text-5xl">✈️</span>
            </div>
          </div>
          {/* Info */}
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Jason</h1>
            <p className="text-emerald-300 text-sm font-medium mb-4 flex items-center justify-center sm:justify-start gap-2">
              <MapPin size={14} />
              旅行博主 · 自由摄影师 · 永远在路上
            </p>
            <p className="text-white/75 leading-relaxed max-w-xl">
              你好，我是 Jason。我相信旅行是最好的教育——
              它教会我们谦逊、好奇和感恩。这里是我记录旅途故事的地方，
              每一篇文章都是真实的经历，每一张照片都是珍贵的记忆。
            </p>
            <div className="flex items-center gap-3 mt-6 justify-center sm:justify-start">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-500 transition flex items-center justify-center">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-500 transition flex items-center justify-center">
                <Twitter size={16} />
              </a>
              <a href="mailto:jason@jason.trip" className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-500 transition flex items-center justify-center">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 text-center">
            <div className={`w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center ${stat.color}`}>
              <stat.icon size={18} />
            </div>
            <div className="text-2xl font-extrabold text-stone-900 mb-1">{stat.value}</div>
            <div className="text-xs text-stone-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* My Story */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 mb-8">
        <h2 className="text-xl font-bold text-stone-900 mb-5 flex items-center gap-2">
          <span className="w-1 h-6 bg-emerald-500 rounded-full inline-block"></span>
          关于这个博客
        </h2>
        <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed space-y-4">
          <p>
            这个博客诞生于一次冰岛极光之旅后的深夜。当时我坐在雷克雅未克的一家咖啡馆，
            看着相机里几千张照片，心想：如果这些故事只存在我的硬盘里，实在太可惜了。
          </p>
          <p>
            于是，<strong>jason.trip</strong> 就这样诞生了。
          </p>
          <p>
            我不是旅行KOL，也不追求网红打卡——我只是一个热爱旅行、喜欢写东西的普通人。
            这里的每篇文章都是我亲身经历的真实记录：有惊喜、有踩坑、有感动，也有一些只有在路上才能领悟的道理。
          </p>
          <p>
            如果你的下一次旅行因为这里的某篇攻略而变得更顺利，那就是我最大的成就感。
          </p>
        </div>
      </div>

      {/* Visited Places */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 mb-8">
        <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
          <span className="w-1 h-6 bg-teal-500 rounded-full inline-block"></span>
          去过的地方
        </h2>
        <div className="space-y-5">
          {destinations.map(dest => (
            <div key={dest.region}>
              <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">{dest.region}</h3>
              <div className="flex flex-wrap gap-2">
                {dest.places.map(place => (
                  <span key={place} className="text-sm px-3 py-1 bg-stone-50 border border-stone-200 rounded-full text-stone-700">
                    {place}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Favorite Tags */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 mb-10">
        <h2 className="text-xl font-bold text-stone-900 mb-5 flex items-center gap-2">
          <span className="w-1 h-6 bg-amber-500 rounded-full inline-block"></span>
          博客话题
        </h2>
        <div className="flex flex-wrap gap-3">
          {topTags.map(t => (
            <Link
              key={t.name}
              to={`/tags/${encodeURIComponent(t.name)}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition hover:opacity-80 ${t.color}`}
            >
              #{t.name} ({t.count})
            </Link>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-stone-900 mb-2">联系我</h2>
        <p className="text-stone-500 text-sm mb-6">
          旅行建议、约稿合作、或者只是想聊聊旅行，都欢迎找我。
        </p>
        <a
          href="mailto:jason@jason.trip"
          className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition font-medium text-sm shadow-md"
        >
          <Mail size={16} />
          发邮件给我
        </a>
      </div>
    </div>
  );
}
