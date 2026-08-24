import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { newsData } from "@/data/news";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, ArrowLeft } from "lucide-react";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = newsData.find((a) => a.slug === slug);
  if (!article) return { title: "Noticia no encontrada" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export async function generateStaticParams() {
  return newsData.map((article) => ({
    slug: article.slug,
  }));
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = newsData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-12 lg:py-16 border-b border-blue-900">
        <Container>
          <div className="max-w-3xl space-y-4">
            <Link
              href="/noticias"
              className="inline-flex items-center gap-1.5 text-xs text-blue-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Volver a Noticias</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{article.category}</Badge>
              {article.isDemo && <Badge variant="warning">Contenido de Demostración</Badge>}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
              <Calendar className="h-4 w-4 text-blue-400" />
              <span>Publicado el {article.date}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Article Body */}
      <section className="py-12 lg:py-16 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Featured Image */}
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Excerpt Lead */}
            <div className="p-4 rounded-xl bg-slate-50 border-l-4 border-blue-600 text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
              {article.excerpt}
            </div>

            {/* Content Paragraphs */}
            <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-4">
              {article.content.split("\n\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Back CTA */}
            <div className="pt-8 border-t border-slate-200 flex justify-between items-center">
              <Button href="/noticias" variant="outline" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Volver al listado de noticias</span>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
