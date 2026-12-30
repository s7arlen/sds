import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { recentNewsItems } from "@/data/schoolContent";
import { withBasePath } from "@/lib/assets";

export function generateStaticParams() {
  return recentNewsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = recentNewsItems.find((item) => item.slug === slug);
  return {
    title: article
      ? `${article.title} | St. Dominic's School CBSE - Mariashram`
      : "News | St. Dominic's School CBSE - Mariashram",
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = recentNewsItems.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = recentNewsItems
    .filter((item) => item.slug !== article.slug)
    .slice(0, 4);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{article.title}</h1>
          <p>
            {article.day} {article.monthYear} &middot; {article.category}
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/news">News &amp; Events</Link> <span>/</span>{" "}
            <span>{article.title}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="grid-sidebar-right">
            <article className="fade-in visible form-card-white">
              <div
                style={{
                  borderRadius: "14px",
                  overflow: "hidden",
                  marginBottom: "24px",
                }}
              >
                <img
                  src={withBasePath(article.image)}
                  alt={article.title}
                  style={{
                    width: "100%",
                    maxHeight: "420px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    background: "var(--light-green)",
                    color: "var(--primary-green)",
                    padding: "4px 12px",
                    borderRadius: "50px",
                    fontSize: "12px",
                    fontWeight: 700,
                  }}
                >
                  {article.category}
                </span>
                <span style={{ fontSize: "13px", color: "var(--text-light)" }}>
                  <i
                    className="fas fa-calendar-alt"
                    style={{
                      color: "var(--accent-gold)",
                      marginRight: "6px",
                    }}
                  ></i>
                  {article.day} {article.monthYear}
                </span>
              </div>

              <h2 className="section-heading-lg">{article.title}</h2>

              {article.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.85,
                    color: "var(--text-body)",
                    marginBottom: "18px",
                  }}
                >
                  {para}
                </p>
              ))}

              <div
                style={{
                  marginTop: "28px",
                  paddingTop: "20px",
                  borderTop: "1px solid #f0f0f0",
                }}
              >
                <Link href="/news" className="btn btn-outline">
                  <i className="fas fa-arrow-left"></i> Back to All News
                </Link>
              </div>
            </article>

            <aside
              className="fade-in visible"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "24px",
                boxShadow: "var(--shadow-md)",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>
                More Recent Stories
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/news/${item.slug}`}
                      style={{
                        display: "block",
                        padding: "12px",
                        borderRadius: "10px",
                        background: "var(--bg-warm)",
                        textDecoration: "none",
                        color: "var(--text-dark)",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          color: "var(--accent-gold)",
                          fontWeight: 700,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.day} {item.monthYear}
                      </span>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          marginTop: "4px",
                          lineHeight: 1.4,
                        }}
                      >
                        {item.title}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
