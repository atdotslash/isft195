import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import { NewsArticle } from "@/data/news";
import { Badge } from "../ui/Badge";

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* News Thumbnail */}
        <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="primary">{article.category}</Badge>
          </div>
          {article.isDemo && (
            <div className="absolute top-3 right-3">
              <Badge variant="warning">Demostración</Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Calendar className="h-3.5 w-3.5 text-blue-600 shrink-0" />
            <span>{article.date}</span>
          </div>

          <h3 className="text-base font-bold text-[#0A2540] group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
            <Link href={`/noticias/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
            {article.excerpt}
          </p>
        </div>
      </div>

      {/* Footer Link */}
      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
          ISFT N.º 195
        </span>
        <Link
          href={`/noticias/${article.slug}`}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
        >
          <span>Leer noticia</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
};
