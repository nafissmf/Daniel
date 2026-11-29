import type { Metadata } from "next";
import { Countdown } from "@/components/countdown";
import { Icon } from "@/components/icon";
import { Motion } from "@/components/motion";
import { ProgramGrid } from "@/components/program-grid";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  cabinetPhilosophy,
  faqs,
  gallery,
  missions,
  pills,
  profiles,
  site,
  stakeholders,
  strategicIssues,
  values,
  vision,
} from "@/lib/content";
import { jsonLd } from "@/lib/seo";

const preview = process.env.VERCEL_ENV === "preview";

export const metadata: Metadata = {
  robots: preview
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <SiteHeader />
      <Motion />

      <main id="main-content">
        <header className="hero" id="beranda">
          <div className="bg ia im" role="img" aria-label="Gedung Rektorat Universitas Diponegoro" />
          <div
            className="blob"
            style={{
              width: 420,
              height: 160,
              right: -120,
              bottom: 60,
              borderRadius: "50%",
              transform: "rotate(-18deg)",
              zIndex: 2,
            }}
          />
          <div className="wrap">
            <div className="txt">
              <span className="tag">{site.cabinet} · Untuk BEM FSM Undip 2027</span>
              <h1>
                Daniel <span>&</span> Kaylila
              </h1>
              <p className="sub">{site.tagline}</p>
              <div className="cta">
                <a
                  href={site.gdoPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-o"
                >
                  <Icon name="file-text" size={16} />
                  <span>Baca GDO</span>
                  <Icon name="arrow-right" size={16} />
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-l"
                >
                  <Icon name="instagram" size={16} />
                  <span>Instagram</span>
                  <Icon name="arrow-right" size={15} />
                </a>
              </div>
            </div>
            <div className="duo">
              <div className="ph i4 im" role="img" aria-label="Daniel dan Kaylila" />
            </div>
          </div>
          <div className="pills">
            {pills.map((pill) => (
              <div key={pill.title}>
                <span className="pill-ic">
                  <Icon name={pill.icon} size={18} />
                </span>
                <span>
                  <b>{pill.title}</b>
                  <small>{pill.text}</small>
                </span>
              </div>
            ))}
          </div>
        </header>

        <section id="tentang" className="reveal">
          <div className="wrap">
            <div className="about">
              <div>
                <span className="dash" />
                <small>Tentang {site.cabinet}</small>
                <h2 className="big">Senyawa Berlabuh</h2>
                <blockquote className="about-quote">
                  “{cabinetPhilosophy.quote}”
                  <cite>— {cabinetPhilosophy.quoteSource}</cite>
                </blockquote>
                <div className="about-meaning">
                  <div>
                    <strong>
                      {cabinetPhilosophy.senyawa.word}{" "}
                      <span>{cabinetPhilosophy.senyawa.phonetic}</span>
                    </strong>
                    <p>{cabinetPhilosophy.senyawa.meaning}</p>
                  </div>
                  <div>
                    <strong>
                      {cabinetPhilosophy.berlabuh.word}{" "}
                      <span>{cabinetPhilosophy.berlabuh.phonetic}</span>
                    </strong>
                    <p>{cabinetPhilosophy.berlabuh.meaning}</p>
                  </div>
                </div>
              </div>
              <div className="about-emblem">
                <img
                  src="/images/logo-senyawa-berlabuh.png"
                  alt="Logo Kabinet Senyawa Berlabuh"
                  width={552}
                  height={599}
                  className="emblem-img"
                />
                <div className="script">
                  Senyawa Merekat,
                  <br />
                  Berlabuh Bermanfaat
                </div>
              </div>
            </div>

            <div className="logo-grid">
              {cabinetPhilosophy.logoMeanings.map((item) => (
                <article key={item.title} className="card logo-card">
                  <span className="logo-ic">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="profil" className="reveal">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="dash" />
                <h2>Profil Kandidat</h2>
                <p>Rekam jejak kepemimpinan dan kontribusi di FSM Universitas Diponegoro.</p>
              </div>
            </div>
            <div className="profiles">
              {profiles.map((profile) => (
                <article key={profile.name} className="card profile">
                  <span className="role">{profile.role}</span>
                  <h3>{profile.name}</h3>
                  <p>{profile.summary}</p>
                  <ul role="list">
                    {profile.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="isu-strategis" className="reveal">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="dash" />
                <h2>Isu Strategis</h2>
                <p>
                  Isu Kesejahteraan Mahasiswa sebagai persoalan jangka panjang yang menjadi fokus
                  pengawalan BEM FSM Undip 2027.
                </p>
              </div>
            </div>
            <div className="issues-grid">
              {strategicIssues.map((issue) => (
                <article key={issue.title} className="card issue-card">
                  <span className="issue-ic">
                    <Icon name={issue.icon} size={20} />
                  </span>
                  <h3>{issue.title}</h3>
                  <p>{issue.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="visi" className="reveal">
          <div className="wrap">
            <div className="vm">
              <div className="visi ib im">
                <h2 className="h-icon">
                  <Icon name="eye" size={24} />
                  <span>Visi</span>
                </h2>
                <p>“{vision}”</p>
              </div>
              <div className="card misi">
                <span className="sq" aria-hidden="true">
                  <Icon name="waves" size={28} />
                </span>
                <h2 className="h-icon">
                  <Icon name="target" size={24} />
                  <span>Misi</span>
                </h2>
                <ol role="list">
                  {missions.map((mission, index) => (
                    <li key={mission}>
                      <span>{index + 1}</span>
                      {mission}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="values-wrap">
              <div className="head values-head">
                <div>
                  <span className="dash" />
                  <h2>Lima Nilai Kabinet</h2>
                  <p>Kompas perilaku seluruh fungsionaris Kabinet Senyawa Berlabuh.</p>
                </div>
              </div>
              <div className="values-grid">
                {values.map((val, index) => (
                  <article key={val.title} className="card value-card">
                    <span className="value-num">0{index + 1}</span>
                    <h3>{val.title}</h3>
                    <p>{val.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="program" className="reveal">
          <div className="prog-w">
            <div
              className="prog-photo i3 im"
              role="img"
              aria-label="Daniel dan Kaylila di taman kampus"
            />
            <div>
              <div className="head">
                <div>
                  <span className="dash" />
                  <h2>8 Program Kerja Unggulan</h2>
                  <p>
                    Klik setiap program untuk melihat rincian tujuan, target capaian, dan linimasa
                    pelaksanaannya.
                  </p>
                </div>
              </div>
              <ProgramGrid />
            </div>
          </div>
        </section>

        <section id="galeri" className="reveal">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="dash" />
                <h2>Mengenal Lebih Dekat</h2>
                <p>
                  Sosok di balik Kabinet Senyawa Berlabuh—kebersamaan, semangat, dan komitmen
                  Daniel &amp; Kaylila untuk BEM FSM Undip 2027.
                </p>
              </div>
            </div>
            <div className="gal">
              {gallery.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className={item.className}
                  role="img"
                  aria-label={item.label}
                  style={item.position ? { backgroundPosition: item.position } : undefined}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="aspirasi" className="reveal">
          <div className="wrap asp">
            <div>
              <span className="dash" />
              <h2>Serap Aspirasi</h2>
              <p>
                Setiap suara mahasiswa FSM berhak mendapat kepastian tindak lanjut, pelaporan
                progres yang transparan, serta pendampingan ruang aman yang setara hingga PSDKU
                Rembang.
              </p>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-n"
              >
                <Icon name="instagram" size={15} />
                <span>Instagram @senyawa_berlabuh</span>
                <Icon name="arrow-right" size={15} />
              </a>
            </div>
            <div className="card quote">
              <span className="quote-toa" aria-hidden="true">
                <Icon name="megaphone" size={22} strokeWidth={1.8} />
              </span>
              <q>{cabinetPhilosophy.quote}</q>
              <span>
                — {cabinetPhilosophy.quoteSource} · {site.greeting}, Daniel & Kaylila
              </span>
            </div>
          </div>
        </section>

        <section id="pemilihan" className="reveal">
          <div className="wrap">
            <div className="vote">
              <div className="ph ia im" aria-hidden="true" />
              <div>
                <h2>Hari Pemilihan · {site.electionDateLabel}</h2>
                <p className="l">
                  Pemira BEM FSM Undip 2027 terbuka bagi seluruh mahasiswa aktif 7 prodi FSM
                  termasuk PSDKU Informatika Rembang.
                </p>
                <Countdown />
              </div>
              <div className="side">
                <span className="script">
                  {site.tagline}
                  <br />
                  Untuk BEM FSM Undip 2027
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="reveal">
          <div className="wrap tf">
            <div>
              <span className="dash" />
              <h2>Sinergi Stakeholder</h2>
              <p className="stake-sub">
                Tiga ranah kolaborasi internal dan eksternal Kabinet Senyawa Berlabuh.
              </p>
              <div className="stake-list">
                {stakeholders.map((item) => (
                  <article key={item.domain} className="card stake-card">
                    <div className="stake-head">
                      <span className="stake-ic">
                        <Icon name={item.icon} size={18} />
                      </span>
                      <h3>{item.domain}</h3>
                    </div>
                    <p>{item.partners}</p>
                  </article>
                ))}
              </div>
            </div>
            <div>
              <div className="head" style={{ margin: 0 }}>
                <div>
                  <span className="dash" />
                  <h2>FAQ</h2>
                  <p>Pertanyaan seputar GDO Kabinet Senyawa Berlabuh dan Pemira FSM Undip 2027</p>
                </div>
              </div>
              <div className="card faq">
                {faqs.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
