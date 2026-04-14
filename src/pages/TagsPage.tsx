import { useParams, Link } from 'react-router-dom';
import { getAllTags, getArticlesByTag, articles } from '../data/articles';
import ArticleCard from '../components/ArticleCard';
import { Hash, ArrowLeft } from 'lucide-react';

export default function TagsPage() {
  const { tag } = useParams<{ tag?: string }>();
  const allTags = getAllTags();

  // If tag is provided, show filtered articles
  if (tag) {
    const decodedTag = decodeURIComponent(tag);
    const filtered = getArticlesByTag(decodedTag);

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <Link
          to="/tags"
          className="flex items-center gap-2 text-stone-500 hover:text-emerald-600 transition text-sm mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          全部标签
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
            <Hash size={20} className="text-emerald-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-stone-900">#{decodedTag}</h1>
            <p className="text-stone-500 text-sm">共 {filtered.length} 篇文章</p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <div className="text-5xl mb-4">🔍</div>
            <p>暂无该标签下的文章</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Tag overview page
  const tagColorMap: Record<string, string> = {};
  allTags.forEach(t => {
    tagColorMap[t.name] = t.color;
  });

  const tagGroups: Record<string, typeof allTags> = {
    '地区': allTags.filter(t => ['北欧', '日本', '南美', '非洲', '欧洲', '国内旅行'].includes(t.name)),
    '旅行方式': allTags.filter(t => ['自由行', '自驾', '徒步', '户外探险', '城市旅行'].includes(t.name)),
    '季节与主题': allTags.filter(t => ['冬季旅行', '秋季旅行', '极光', '沙漠', '文化之旅', '美食'].includes(t.name)),
    '其他': allTags.filter(t => !['北欧', '日本', '南美', '非洲', '欧洲', '国内旅行', '自由行', '自驾', '徒步', '户外探险', '城市旅行', '冬季旅行', '秋季旅行', '极光', '沙漠', '文化之旅', '美食'].includes(t.name)),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 mb-4 shadow-lg">
          <Hash size={26} className="text-white" />
        </div>
        <h1 className="text-3xl font-extrabold text-stone-900 mb-2">标签分类</h1>
        <p className="text-stone-500">按主题浏览旅行故事，共 {allTags.length} 个标签，{articles.length} 篇文章</p>
      </div>

      {/* All tags flat cloud */}
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 mb-10">
        <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-widest mb-5">全部标签</h2>
        <div className="flex flex-wrap gap-3">
          {allTags.map(t => (
            <Link
              key={t.name}
              to={`/tags/${encodeURIComponent(t.name)}`}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition hover:opacity-80 hover:scale-105 ${t.color}`}
            >
              <Hash size={12} />
              {t.name}
              <span className="ml-1 text-xs opacity-60">({t.count})</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Tag groups */}
      <div className="space-y-8">
        {Object.entries(tagGroups).filter(([, tags]) => tags.length > 0).map(([group, tags]) => (
          <div key={group} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
            <h2 className="text-sm font-bold text-stone-500 uppercase tracking-widest mb-4">{group}</h2>
            <div className="space-y-3">
              {tags.map(t => (
                <Link
                  key={t.name}
                  to={`/tags/${encodeURIComponent(t.name)}`}
                  className="flex items-center justify-between group hover:bg-stone-50 rounded-xl px-3 py-2.5 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${t.color}`}>
                      <Hash size={13} />
                    </span>
                    <span className="text-stone-800 font-medium group-hover:text-emerald-600 transition">{t.name}</span>
                  </div>
                  <span className="text-xs text-stone-400 group-hover:text-emerald-500 transition">{t.count} 篇 →</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
