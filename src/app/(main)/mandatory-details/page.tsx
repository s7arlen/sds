import type { Metadata } from "next";
import Link from "next/link";
import MandatoryDocsFilter from "@/components/MandatoryDocsFilter";

export const metadata: Metadata = {
  title: "Mandatory Details | St. Dominic's School CBSE - Mariashram",
};

export default function MandatoryDetailsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Mandatory Details</h1>
          <p>
            CBSE Mandatory Public Disclosure, statutory certificates, academic
            records, and governance documents.
          </p>
          <div className="breadcrumb">
            <Link href="/">Home</Link> <span>/</span>{" "}
            <span>Mandatory Details</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-warm)" }}>
        <div className="container">
          <div className="section-header fade-in">
            <div className="section-label">Public Disclosure</div>
            <h2>Official School Documents &amp; Disclosures</h2>
            <p>
              Browse or search all 22 official disclosure records organized
              across five statutory categories.
            </p>
          </div>

          <MandatoryDocsFilter />
        </div>
      </section>
    </>
  );
}
