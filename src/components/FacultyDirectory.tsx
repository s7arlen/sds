"use client";

import { useMemo, useState } from "react";
import { facultyMembers, type FacultyMember } from "@/data/faculty";
import { withBasePath } from "@/lib/assets";

type DeptFilter =
  | "All"
  | "Teaching Staff"
  | "Kindergarten"
  | "Specialists & P.E.T"
  | "Admin & Support";

function getDepartment(member: FacultyMember): Exclude<DeptFilter, "All"> {
  const r = member.role.toLowerCase();
  if (r.includes("kindergarten")) return "Kindergarten";
  if (
    r.includes("abacus") ||
    r.includes("p.e.t") ||
    r.includes("communicative") ||
    r.includes("comp") ||
    r.includes("wellness") ||
    r.includes("librarian")
  ) {
    return "Specialists & P.E.T";
  }
  if (
    r.includes("supportive") ||
    r.includes("clerk") ||
    r.includes("accountant") ||
    r.includes("security")
  ) {
    return "Admin & Support";
  }
  return "Teaching Staff";
}

const filters: DeptFilter[] = [
  "All",
  "Teaching Staff",
  "Kindergarten",
  "Specialists & P.E.T",
  "Admin & Support",
];

export default function FacultyDirectory() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState<DeptFilter>("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return facultyMembers.filter((m) => {
      const matchesDept = dept === "All" || getDepartment(m) === dept;
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [search, dept]);

  return (
    <>
      <div className="filter-toolbar">
        <div className="search-input-wrap">
          <i className="fas fa-search"></i>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search faculty by name or role..."
            aria-label="Search faculty by name or role"
          />
        </div>
        <div className="filter-pills">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setDept(f)}
              className={`filter-pill${dept === f ? " active" : ""}`}
            >
              {f}
            </button>
          ))}
        </div>
        <p style={{ fontSize: "13px", color: "var(--text-light)" }}>
          Showing {filtered.length} of {facultyMembers.length} staff members
        </p>
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            background: "var(--white)",
            borderRadius: "16px",
            padding: "40px 24px",
            textAlign: "center",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <p style={{ color: "var(--text-light)", marginBottom: "12px" }}>
            No faculty or staff matched &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSearch("");
              setDept("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid-faculty">
          {filtered.map((member, idx) => (
            <div
              key={`${member.name}-${idx}`}
              className="card fade-in visible"
              style={{ padding: "0", overflow: "hidden", textAlign: "center" }}
            >
              <div style={{ height: "240px", overflow: "hidden" }}>
                <img
                  src={withBasePath(member.image)}
                  alt={member.name}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ padding: "18px 16px" }}>
                <h3 style={{ fontSize: "17px", marginBottom: "4px" }}>
                  {member.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "var(--primary-green)",
                    fontWeight: 600,
                  }}
                >
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
