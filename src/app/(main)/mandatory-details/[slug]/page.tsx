import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mandatoryDocs } from "@/data/mandatoryDocs";
import { withBasePath } from "@/lib/assets";

export function generateStaticParams() {
  return mandatoryDocs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = mandatoryDocs.find((d) => d.slug === slug);
  return {
    title: doc
      ? `${doc.title} | St. Dominic's School CBSE - Mariashram`
      : "Mandatory Details | St. Dominic's School CBSE - Mariashram",
  };
}

export default async function MandatoryDocDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = mandatoryDocs.find((d) => d.slug === slug);
  if (!doc) notFound();

  const relatedDocs = mandatoryDocs.filter(
    (d) => d.category === doc.category && d.slug !== doc.slug
  );
  const pdfUrl = doc.pdf ? withBasePath(doc.pdf) : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{doc.title}</h1>
          <p>{doc.category}</p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <Link href="/mandatory-details">Mandatory Details</Link>{" "}
            <span>/</span> <span>{doc.title}</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 340px",
              gap: "32px",
              alignItems: "start",
            }}
          >
            <div
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "32px",
                boxShadow: "var(--shadow-lg)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "16px",
                  marginBottom: "24px",
                  paddingBottom: "20px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      background: "var(--light-green)",
                      color: "var(--primary-green)",
                      padding: "4px 12px",
                      borderRadius: "50px",
                      fontSize: "12px",
                      fontWeight: 700,
                      marginBottom: "8px",
                    }}
                  >
                    {doc.category}
                  </span>
                  <h2 style={{ fontSize: "28px" }}>{doc.title}</h2>
                </div>
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="btn btn-primary"
                  >
                    <i className="fas fa-download"></i> Download PDF
                  </a>
                )}
              </div>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.7,
                  color: "var(--text-body)",
                  marginBottom: "24px",
                }}
              >
                {doc.description}
              </p>

              {pdfUrl ? (
                <div
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "#f9fafb",
                  }}
                >
                  <iframe
                    src={pdfUrl}
                    title={doc.title}
                    style={{ width: "100%", height: "720px", border: "none" }}
                  />
                </div>
              ) : (
                <div
                  style={{
                    padding: "32px",
                    background: "var(--bg-warm)",
                    borderRadius: "12px",
                    border: "1px solid #e5e7eb",
                    textAlign: "center",
                  }}
                >
                  <p style={{ marginBottom: "16px", color: "var(--text-body)" }}>
                    All individual CBSE Mandatory Public Disclosure documents
                    are available in the directory.
                  </p>
                  <Link href="/mandatory-details" className="btn btn-outline">
                    <i className="fas fa-arrow-left"></i> View All Disclosure
                    Documents
                  </Link>
                </div>
              )}
            </div>

            <aside
              className="fade-in"
              style={{
                background: "var(--white)",
                borderRadius: "20px",
                padding: "24px",
                boxShadow: "var(--shadow-md)",
                borderTop: "4px solid var(--accent-gold)",
              }}
            >
              <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>
                More in {doc.category}
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {relatedDocs.map((rel) => (
                  <li key={rel.slug}>
                    <Link
                      href={`/mandatory-details/${rel.slug}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        background: "var(--bg-warm)",
                        color: "var(--text-dark)",
                        textDecoration: "none",
                        fontSize: "14px",
                        fontWeight: 500,
                      }}
                    >
                      <i
                        className="fas fa-chevron-right"
                        style={{ color: "var(--accent-gold)", fontSize: "11px" }}
                      ></i>
                      {rel.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "20px" }}>
                <Link
                  href="/mandatory-details"
                  className="btn btn-outline"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  All Categories
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
