import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, getPost, posts } from "@/lib/blog";

export function generateStaticParams() {
  // Com cacheComponents, a rota não pode ficar sem parâmetros; enquanto não
  // houver posts, devolve um slug sentinela que cai no notFound() abaixo.
  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: "__sem-posts__" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function PostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <main id="conteudo">
      <article className="post">
        <div className="wrap">
          <p className="eyebrow">{formatDate(post.date)}</p>
          <h1>{post.title}</h1>
          {post.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
