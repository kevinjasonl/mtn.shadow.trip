import { articles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { Plane, Camera, MapPin } from 'lucide-react';

export default function HomePage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-teal-800 to-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-emerald-400 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-teal-300 blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
            <Plane size={14} className="text-emerald-300" />
            <span className="text-emerald-200">旅行博客 · 真实记录</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-5 leading-tight tracking-tight">
            用脚步丈量世界<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
              用文字记录旅途
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            从冰岛的极光到撒哈拉的星空，分享真实的旅行故事、实用攻略与旅途感悟。
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-white/50">
            <div className="flex items-center gap-2">
              <Camera size={16} className="text-emerald-300" />
              <span>{articles.length} 篇游记</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-teal-300" />
              <span>6 个国家与地区</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">

        {/* Featured Article */}
        <section className="mb-14">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full inline-block"></span>
              精选文章
            </h2>
          </div>
          <ArticleCard article={featured} featured />
        </section>

        {/* All Articles */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
              <span className="w-1 h-6 bg-teal-500 rounded-full inline-block"></span>
              全部游记
            </h2>
            <span className="text-sm text-stone-400">{articles.length} 篇</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
