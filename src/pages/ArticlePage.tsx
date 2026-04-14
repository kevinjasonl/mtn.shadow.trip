import { useParams, Link, useNavigate } from 'react-router-dom';
import { getArticleBySlug } from '../data/articles';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Clock, MapPin, Tag, CalendarDays } from 'lucide-react';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const article = getArticleBySlug(slug || '');

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">🗺️</div>
        <h2 className="text-2xl font-bold text-stone-800 mb-2">找不到这篇文章</h2>
        <p className="text-stone-500 mb-6">它可能已经消失在旅途中了…</p>
        <Link to="/" className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition text-sm font-medium">
          返回首页
        </Link>
      </div>
    );
  }

  const tagColors = [
    'bg-emerald-100 text-emerald-700 border-emerald-200',
    'bg-sky-100 text-sky-700 border-sky-200',
    'bg-amber-100 text-amber-700 border-amber-200',
    'bg-rose-100 text-rose-700 border-rose-200',
    'bg-violet-100 text-violet-700 border-violet-200',
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-stone-500 hover:text-emerald-600 transition text-sm mb-8 group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        返回
      </button>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {article.tags.map((tag, i) => (
          <Link
            key={tag}
            to={`/tags/${encodeURIComponent(tag)}`}
            className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border transition hover:opacity-80 ${tagColors[i % tagColors.length]}`}
          >
            <Tag size={10} />
            {tag}
          </Link>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight mb-5">
        {article.title}
      </h1>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-5 text-sm text-stone-500 mb-8 pb-6 border-b border-stone-100">
        <span className="flex items-center gap-1.5">
          <MapPin size={14} className="text-emerald-500" />
          {article.location}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays size={14} className="text-teal-500" />
          {article.date}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={14} className="text-stone-400" />
          约 {article.readTime} 分钟阅读
        </span>
      </div>

      {/* Cover Image */}
      <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-72 sm:h-96 object-cover"
        />
      </div>

      {/* Markdown Content */}
      <article className="prose prose-stone prose-lg max-w-none
        prose-headings:font-bold prose-headings:text-stone-900
        prose-h1:text-3xl prose-h2:text-2xl prose-h2:border-b prose-h2:border-stone-100 prose-h2:pb-2
        prose-h3:text-xl prose-h3:text-emerald-800
        prose-p:text-stone-700 prose-p:leading-relaxed
        prose-a:text-emerald-600 prose-a:no-underline hover:prose-a:underline
        prose-strong:text-stone-900
        prose-blockquote:border-l-4 prose-blockquote:border-emerald-400 prose-blockquote:bg-emerald-50 prose-blockquote:py-1 prose-blockquote:rounded-r-lg
        prose-code:bg-stone-100 prose-code:text-emerald-700 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
        prose-pre:bg-stone-900 prose-pre:text-emerald-300 prose-pre:rounded-xl
        prose-table:text-sm
        prose-th:bg-emerald-50 prose-th:text-emerald-800
        prose-img:rounded-xl prose-img:shadow-md
        prose-li:text-stone-700
      ">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {article.content}
        </ReactMarkdown>
      </article>

      {/* Back to top & list */}
      <div className="mt-14 pt-8 border-t border-stone-100 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 px-5 py-2.5 border border-stone-200 rounded-lg text-sm text-stone-600 hover:border-emerald-400 hover:text-emerald-700 transition"
        >
          <ArrowLeft size={15} />
          全部文章
        </Link>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg text-sm hover:bg-emerald-600 transition"
        >
          回到顶部
        </button>
      </div>
    </div>
  );
}
