import { useState } from 'react';
import { assetPath } from '@/assetPath';
import {
  ArrowDownRight,
  ArrowUpRight,
  Facebook,
  Instagram,
  Menu,
  Mic2,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';

const socialLinks = [
  { label: 'Instagram', handle: '@forevercfr', href: 'https://www.instagram.com/forevercfr', icon: Instagram },
  { label: 'Facebook', handle: 'Comedian Forever', href: 'https://www.facebook.com/forevercfr', icon: Facebook },
  { label: 'YouTube', handle: 'Comedian Forever', href: 'https://www.youtube.com/results?search_query=Comedian+Forever', icon: Youtube },
];

function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell about-page" id="top">
      <header className="site-header about-header">
        <a className="wordmark" href="/#home" onClick={closeMenu} aria-label="Forever home">
          <span className="wordmark-symbol">F</span>
          <span className="wordmark-name">FOREVER</span>
        </a>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="/#home" onClick={closeMenu}>Home</a>
          <a className="active-link" href="/about" onClick={closeMenu}>About</a>
          <a href="/#shows" onClick={closeMenu}>Shows</a>
          <a href="/#connect" onClick={closeMenu}>Connect</a>
        </nav>

        <a className="header-cta" href="/#connect">
          <span>Work with Forever</span>
          <ArrowUpRight size={16} strokeWidth={1.8} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="about-hero">
          <div className="about-hero-image" role="img" aria-label="Forever standing in front of a crowd with the lights up" style={{ backgroundImage: `url("${assetPath('IMG_0338.jpeg')}")` }} />
          <div className="about-hero-overlay" />
          <div className="page-width about-hero-content">
            <p className="eyebrow light about-kicker"><span /> About Forever</p>
            <h1 className="about-reveal">More than<br /><em>the punchline.</em></h1>
            <div className="about-hero-bottom about-reveal about-reveal-delay">
              <p>Stand-up comedian. Host. Storyteller. A live performer who knows how to turn a room into a shared moment.</p>
              <span>01 — Profile</span>
            </div>
          </div>
          <div className="about-scroll-cue"><ArrowDownRight size={20} strokeWidth={1.5} /> Scroll to explore</div>
        </section>

        <section className="about-intro page-width">
          <div className="section-label about-reveal"><span>01</span> What he brings</div>
          <div className="about-intro-grid">
            <p className="about-statement about-reveal about-reveal-delay">Every room is a conversation waiting to happen.</p>
            <div className="about-copy about-reveal about-reveal-delay-2">
              <p className="eyebrow">Meet FOREVER</p>
              <h2>Built for the<br /><em>live moment.</em></h2>
              <p>Akuidolo Orevaoghene, known to audiences as Comedian Forever, is a stand-up comedian and host whose work is made for the energy of a live room.</p>
              <p>From the first introduction to the last laugh, Forever brings sharp observations, spontaneous crowd connection, and stories that feel unmistakably his.</p>
              <div className="about-signature">
                <Sparkles size={18} strokeWidth={1.5} />
                <span>AKUIDOLO OREVAOGHENE<small>Comedian Forever</small></span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-services">
          <div className="page-width">
            <div className="about-services-heading about-reveal">
              <div className="section-label section-label-light"><span>02</span> The portfolio</div>
              <h2>Made for the<br /><em>moment.</em></h2>
              <p>Whether it is a full comedy set or the voice guiding an entire event, Forever brings presence, pace, and a room full of energy.</p>
            </div>

            <div className="service-grid">
              <article className="service-card about-reveal about-reveal-delay">
                <div className="service-topline"><span>01</span><Mic2 size={20} strokeWidth={1.5} /></div>
                <h3>Live<br /><em>comedy</em></h3>
                <p>Unfiltered stand-up built around sharp stories, big reactions, and the beautiful unpredictability of a live audience.</p>
                <span className="service-link">On stage <ArrowUpRight size={16} /></span>
              </article>
              <article className="service-card about-reveal about-reveal-delay-2">
                <div className="service-topline"><span>02</span><Sparkles size={20} strokeWidth={1.5} /></div>
                <h3>Hosting &amp;<br /><em>MC</em></h3>
                <p>A natural guide for the room, keeping the programme moving and every guest feeling part of the experience.</p>
                <span className="service-link">In the room <ArrowUpRight size={16} /></span>
              </article>
              <article className="service-card about-reveal about-reveal-delay-3">
                <div className="service-topline"><span>03</span><ArrowDownRight size={21} strokeWidth={1.5} /></div>
                <h3>Stories that<br /><em>stay.</em></h3>
                <p>Honest, relatable storytelling that turns everyday life into the kind of memory an audience carries home.</p>
                <span className="service-link">Always Forever <ArrowUpRight size={16} /></span>
              </article>
            </div>
          </div>
        </section>

        <section className="portfolio-section page-width">
          <div className="portfolio-heading about-reveal">
            <div className="section-label"><span>03</span> On stage</div>
            <p>Different rooms.<br /><em>Same energy.</em></p>
          </div>
          <div className="portfolio-grid">
            <figure className="portfolio-image portfolio-image-main about-reveal about-reveal-delay">
              <img src={assetPath('IMG_0330 copy.jpeg')} alt="Forever performing in front of a red stage backdrop" />
              <figcaption><span>01</span> The stage is home.</figcaption>
            </figure>
            <figure className="portfolio-image portfolio-image-side about-reveal about-reveal-delay-2">
              <img src={assetPath('IMG_0335.jpeg')} alt="Forever holding a microphone during a live performance" />
              <figcaption><span>02</span> The mic is always on.</figcaption>
            </figure>
            <figure className="portfolio-image portfolio-image-wide about-reveal about-reveal-delay-3">
              <img src={assetPath('IMG_0337.jpeg')} alt="A packed audience enjoying a Forever performance" />
              <figcaption><span>03</span> The audience completes the picture.</figcaption>
            </figure>
          </div>
        </section>

        <section className="about-cta">
          <div className="page-width about-cta-inner about-reveal">
            <p className="eyebrow light">Keep up with the journey</p>
            <h2>Catch the next<br /><em>chapter.</em></h2>
            <p>Show announcements, behind-the-scenes moments, and the next live experience are always close by.</p>
            <a className="text-link light-link" href="/#connect">Connect with Forever <ArrowUpRight size={18} strokeWidth={1.8} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top page-width">
          <div className="footer-mark">
            <img src={assetPath('IMG_0045.png')} alt="Expertise Entertainments and Events" />
          </div>
          <div className="about-footer-socials">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon size={18} strokeWidth={1.6} />
              </a>
            ))}
          </div>
          <div className="footer-side">
            <p>Laugh now.<br />Remember forever.</p>
            <a href="#top" className="back-to-top">Back to top <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="footer-bottom page-width">
          <span>© 2026 Comedian Forever</span>
          <span>The social experiment world tour</span>
          <span>Made for the laugh</span>
        </div>
      </footer>
    </div>
  );
}

export default AboutPage;
