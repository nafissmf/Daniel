import { Icon } from "@/components/icon";
import { Logo } from "@/components/logo";
import { navLinks, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <>
      <section className="footer-cta reveal">
        <div className="wrap">
          <h2>
            Senyawa Merekat,
            <br />
            Berlabuh Bermanfaat.
          </h2>
          <p>
            Kenali gagasan, isu strategis, dan 8 program kerja unggulan Kabinet Senyawa Berlabuh
            untuk BEM FSM Undip 2027.
          </p>
          <div className="cta-capsule">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="capsule-link"
            >
              <Icon name="instagram" size={16} />
              <span>@senyawa_berlabuh</span>
            </a>
            <a
              href={site.gdoPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              <span>Baca GDO</span>
              <Icon name="arrow-right" size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer reveal">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <Logo />
              <p className="footer-desc">
                Untuk BEM FSM Universitas Diponegoro 2027 · Daniel &amp; Kaylila
              </p>
            </div>
            <nav className="footer-nav" aria-label="Footer">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <div className="footer-legal">
              <span>© 2027 {site.cabinet}</span>
              <a href={site.gdoPdfUrl} target="_blank" rel="noopener noreferrer">
                Baca GDO
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
            <span className="footer-meta">
              Untuk BEM FSM Universitas Diponegoro · {site.electionDateLabel}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
