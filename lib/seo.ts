import { faqs, profiles, site, socials } from "@/lib/content";

const ogImage = {
  url: "/images/i4.jpg",
  width: 800,
  height: 1200,
  alt: "Daniel Lamganda Tua Gultom dan Kaylila Alexandra Nesta — Kabinet Senyawa Berlabuh",
};

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return site.domain;
}

export const seo = {
  title: site.title,
  description: site.description,
  keywords: [
    "Kabinet Senyawa Berlabuh",
    "Senyawa Merekat Berlabuh Bermanfaat",
    "BEM FSM Undip 2027",
    "Grand Design Organization BEM FSM Undip",
    "Daniel Lamganda Tua Gultom",
    "Kaylila Alexandra Nesta",
    "Pemira BEM FSM Undip",
    "FSM Undip",
    "Fakultas Sains dan Matematika Universitas Diponegoro",
    "PSDKU Informatika Rembang",
  ],
  image: ogImage,
};

export function jsonLd() {
  const url = getSiteUrl();
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        name: "Kabinet Senyawa Berlabuh — Daniel & Kaylila",
        url,
        inLanguage: "id-ID",
        description: site.description,
        sameAs: socials.map((item) => item.href),
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: site.title,
        description: site.description,
        inLanguage: "id-ID",
        isPartOf: { "@id": `${url}/#website` },
        primaryImageOfPage: `${url}${ogImage.url}`,
        about: [{ "@id": `${url}/#daniel` }, { "@id": `${url}/#kaylila` }],
      },
      ...profiles.map((profile) => ({
        "@type": "Person",
        "@id": `${url}/#${profile.name.startsWith("Daniel") ? "daniel" : "kaylila"}`,
        name: profile.name,
        description: profile.summary,
        jobTitle: profile.role,
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Fakultas Sains dan Matematika Universitas Diponegoro",
          url: "https://fsm.undip.ac.id/",
        },
        image: `${url}${ogImage.url}`,
      })),
      {
        "@type": "Event",
        name: "Pemilihan Umum Raya BEM FSM Undip 2027 — Kabinet Senyawa Berlabuh",
        description:
          "Pemilihan Ketua dan Wakil Ketua BEM Fakultas Sains dan Matematika Universitas Diponegoro 2027 pada 8–10 Desember 2026.",
        startDate: site.electionAt,
        endDate: site.electionEndAt,
        eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        image: `${url}${ogImage.url}`,
        location: {
          "@type": "Place",
          name: "Fakultas Sains dan Matematika Universitas Diponegoro",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Semarang",
            addressRegion: "Jawa Tengah",
            addressCountry: "ID",
          },
        },
        organizer: { "@id": `${url}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return JSON.stringify(graph).replace(/</g, "\\u003c");
}
