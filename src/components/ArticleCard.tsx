import { Link } from 'react-router-dom';
import type { Article } from '../types';
import { Clock, MapPin, Tag } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const tagColors = [
    'bg-emerald-100 text-emerald-700',
    'bg-sky-100 text-sky-700',
    'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700',
    'bg-violet-100 text-violet-700',
  ];

  if (featured) {
    return (
      <Link to={`/article/${article.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="relative h-72 sm:h-96 overflow-hidden">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              {article.tags.slice(0, 2).map((tag, i) => (
                <span key={tag} className={`text-xs px-2.5 py-1 rounded-full font-medium ${tagColors[i % tagColors.length]}`}>
                  {tag}
                </span>
              ))}
              <span className="text-xs bg-white/20 backdrop-blur px-2.5 py-1 rounded-full">精选</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 leading-snug line-clamp-2">{article.title}</h2>
            <p className="text-sm text-white/75 line-clamp-2 mb-4">{article.excerpt}</p>
            <div className="flex items-center gap-4 text-xs text-white/60">
              <span className="flex items-center gap-1"><MapPin size={12} />{article.location}</span>
              <span className="flex items-center gap-1"><Clock size={12} />{article.readTime} 分钟阅读</span>
              <span>{article.date}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/article/${article.slug}`} className="group block bg-white rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      <div className="relative h-48 overflow-hidden">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${tagColors[0]}`}>
            {article.tags[0]}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-stone-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {article.title}
        </h3>
        <p className="text-stone-500 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-stone-400">
          <span className="flex items-center gap-1"><MapPin size={11} />{article.location}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{article.readTime} 分钟</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {article.tags.slice(1, 3).map((tag, i) => (
            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tagColors[(i + 1) % tagColors.length]}`}>
              <Tag size={9} className="inline mr-1" />{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
