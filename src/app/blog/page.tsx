import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artigos sobre recuperação de créditos, parcelamentos federais, Reforma Tributária e redução de INSS, PIS e COFINS.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <main id="conteudo">
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Blog</p>
          <h1>Artigos</h1>
          <p className="page-lead">
            Recuperação de créditos, parcelamentos federais, Reforma
            Tributária e a leitura tributária que cada setor precisa ter.
          </p>
        </div>
      </section>

      <section className="section section-line" aria-label="Lista de artigos">
        <div className="wrap">
          {posts.length > 0 ? (
            <ol className="blog-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="blog-item">
                    <span className="blog-date">{formatDate(post.date)}</span>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="blog-empty">
              Os primeiros artigos estão em produção — sobre parcelamentos,
              Reforma Tributária e a redução de INSS, PIS e COFINS.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
