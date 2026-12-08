import { useEffect, useRef, useState } from 'react';
import AboutPage from '@/AboutPage';
import NotifySignup from '@/NotifySignup';
import { assetPath } from '@/assetPath';
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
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

const tourSlides = [
  { id: 'ypWP17ix-Ok', label: 'Forever Stereotype', title: 'Forever stand-up comedy teaser — Forever Stereotype' },
  { id: '9sKkWlzgyyM', label: 'Forever Funny with Forever', title: 'Forever stand-up comedy teaser — Forever Funny with Forever' },
  { id: 'Ye2sZQfvlms', label: 'No Safe Space', title: 'Forever stand-up comedy teaser — No Safe Space' },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const tourRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -7% 0px' },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const slideTimer = window.setInterval(() => {
      setSlideIndex((currentIndex) => (currentIndex + 1) % tourSlides.length);
    }, 9000);

    return () => window.clearInterval(slideTimer);
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateScrollMotion = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const tour = tourRef.current;

        if (tour) {
          const tourProgress = Math.min(
            1,
            Math.max(0, (window.innerHeight - tour.getBoundingClientRect().top) / (window.innerHeight + tour.offsetHeight)),
          );
          tour.style.setProperty('--tour-scale', (1.08 - tourProgress * 0.08).toFixed(3));
          tour.style.setProperty('--tour-y', `${((0.5 - tourProgress) * 36).toFixed(1)}px`);
        }
      });
    };

    updateScrollMotion();
    window.addEventListener('scroll', updateScrollMotion, { passive: true });
    window.addEventListener('resize', updateScrollMotion);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateScrollMotion);
      window.removeEventListener('resize', updateScrollMotion);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleVideoLoad = (event: React.SyntheticEvent<HTMLIFrameElement>) => {
    event.currentTarget.classList.add('is-playing');
    event.currentTarget.closest('.tour-feature')?.classList.add('is-video-ready');
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Forever home">
          <span className="wordmark-symbol">F</span>
          <span className="wordmark-name">FOREVER</span>
        </a>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="/about">About</a>
          <a href="#shows" onClick={closeMenu}>Shows</a>
          <a href="#moments" onClick={closeMenu}>Moments</a>
          <a href="#connect" onClick={closeMenu}>Connect</a>
        </nav>

        <a className="header-cta" href="#shows">
          <span>Upcoming shows</span>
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
        <section className="hero-section" id="home">
          <div className="hero-photo" role="img" aria-label="Forever performing on stage" style={{ backgroundImage: `url("${assetPath('IMG_0331 copy.jpeg')}")` }} />
          <div className="hero-wash" />
          <div className="hero-content page-width">
            <div className="hero-kicker reveal-item" data-reveal="fade"><span className="kicker-line" /> Stand-up comedian · host · storyteller</div>
            <div className="hero-tour-lockup reveal-item reveal-delay-1" data-reveal="up">
              <p className="hero-tour-eyebrow">FOREVER IS COMING TO YOUR CITY!</p>
              <h1>2027<br /><span>WORLD TOUR</span></h1>
              <div className="hero-tour-facts" aria-label="Eight countries, eighteen cities, one man, one mic">
                <span>Eight countries.</span>
                <span>Eighteen cities.</span>
                <span>One man.</span>
                <span>One mic.</span>
              </div>
            </div>
            <div className="hero-notify reveal-item reveal-delay-2" data-reveal="up">
              <NotifySignup />
            </div>
            <div className="hero-bottomline reveal-item reveal-delay-2" data-reveal="up">
              <p>The Social Experiment World Tour is coming next year. Pull up, laugh loud, and leave lighter.</p>
              <a className="round-link" href="#shows" aria-label="Discover the 2027 world tour">
                <ArrowDownRight size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>
          <div className="hero-side-note">2027 world tour <span>— 8 countries · 18 cities</span></div>
          <div className="hero-number">01</div>
        </section>

        <section className="statement-section page-width" id="shows">
          <div className="section-label reveal-item" data-reveal="fade"><span>01</span> The live experience</div>
          <div className="statement-grid">
            <div>
              <p className="display-statement reveal-item reveal-delay-1" data-reveal="up">The room changes<br />when <em>Forever</em><br />takes the mic.</p>
            </div>
            <div className="statement-copy reveal-item reveal-delay-2" data-reveal="up">
              <p className="eyebrow">Up Coming Shows</p>
              <h2>Catch FOREVER<br /><span>Live!</span></h2>
              <p>Get ready for unforgettable comedy experiences, exciting performances and memorable moments. <strong>FOREVER</strong> is getting ready to hit the stage near you!</p>
              <div className="coming-soon-card">
                <div className="coming-soon-icon"><CalendarDays size={21} strokeWidth={1.5} /></div>
                <div>
                  <p className="card-title">Dates dropping soon</p>
                  <p className="card-text">Be the first to hear when the next show is announced.</p>
                </div>
                <a href="https://www.instagram.com/forevercfr" target="_blank" rel="noreferrer" aria-label="Follow Forever on Instagram">
                  <ArrowUpRight size={18} strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="tour-feature" ref={tourRef}>
          <div className="tour-videos" aria-hidden="true">
            {tourSlides.map((slide, index) => (
              <div className={index === slideIndex ? 'tour-video-wrap is-active' : 'tour-video-wrap'} key={slide.id}>
                <iframe
                  className="tour-video"
                  src={`https://www.youtube-nocookie.com/embed/${slide.id}?autoplay=1&mute=1&loop=1&playlist=${slide.id}&controls=0&rel=0&playsinline=1&modestbranding=1`}
                  title={slide.title}
                  allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  tabIndex={-1}
                  onLoad={handleVideoLoad}
                />
              </div>
            ))}
          </div>
          <div className="tour-photo" role="img" aria-label="Forever performing against a red stage backdrop" style={{ backgroundImage: `url("${assetPath('IMG_0330.jpeg')}")` }} />
          <div className="tour-overlay" />
          <div className="tour-content page-width">
            <div className="tour-year-watermark" aria-hidden="true">2027</div>
            <div className="tour-topline reveal-item" data-reveal="fade"><span>02</span><span>Next up · 2027</span></div>
            <div className="tour-copy reveal-item reveal-delay-1" data-reveal="up">
              <p className="eyebrow light">Forever is coming to your city</p>
              <h2><span>THE SOCIAL</span><em>EXPERIMENT</em><span>WORLD TOUR</span></h2>
              <div className="tour-announcement">
                <span className="tour-year">2027</span>
                <span className="tour-status"><strong>Coming next year</strong><small>Date to be announced</small></span>
              </div>
              <div className="tour-campaign-line">
                <strong>FOREVER IS COMING TO YOUR CITY!</strong>
                <span><b>08</b> countries <i /> <b>18</b> cities <i /> <b>01</b> man · <b>01</b> mic</span>
              </div>
            </div>
            <div className="tour-bottomline reveal-item reveal-delay-2" data-reveal="fade">
              <div className="tour-slide-nav" role="group" aria-label="Teaser clips">
                {tourSlides.map((slide, index) => (
                  <button
                    className={index === slideIndex ? 'tour-slide-dot is-active' : 'tour-slide-dot'}
                    type="button"
                    key={slide.id}
                    aria-label={`Show teaser clip ${index + 1} of ${tourSlides.length}: ${slide.label}`}
                    aria-pressed={index === slideIndex}
                    onClick={() => setSlideIndex(index)}
                  />
                ))}
              </div>
              <div className="tour-stamp"><Mic2 size={15} /> LIVE COMEDY / LIVE ENERGY</div>
            </div>
          </div>
        </section>

        <section className="moments-section page-width" id="moments">
          <div className="section-heading-row reveal-item" data-reveal="up">
            <div className="section-label"><span>03</span> The Forever gallery</div>
            <p>One man. One mic.<br /><em>Every room alive.</em></p>
          </div>
          <div className="gallery-grid gallery-grid-new">
            <figure className="gallery-card gallery-card-feature gallery-card-hero reveal-item reveal-delay-1" data-reveal="up">
              <img src={assetPath('IMG_0366.jpeg')} alt="Forever holding a microphone in front of an audience's phone lights" />
              <figcaption><span>01</span> The crowd becomes the light.</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-feature gallery-card-tall reveal-item reveal-delay-2" data-reveal="up">
              <img src={assetPath('IMG_0330 copy 2.jpeg')} alt="Forever performing in front of a No Safe Space stage backdrop" />
              <figcaption><span>02</span> No safe space for a quiet room.</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-feature gallery-card-wide reveal-item reveal-delay-1" data-reveal="up">
              <img src={assetPath('IMG_0364.jpeg')} alt="Forever delivering a joke against a red stage backdrop" />
              <figcaption><span>03</span> Every punchline lands bigger live.</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-feature gallery-card-detail reveal-item reveal-delay-2" data-reveal="up">
              <img src={assetPath('IMG_0363.jpeg')} alt="Forever standing on stage before a packed audience" />
              <figcaption><span>04</span> Front row energy, worldwide.</figcaption>
            </figure>
            <figure className="gallery-card gallery-card-feature gallery-card-portrait reveal-item reveal-delay-3" data-reveal="up">
              <img src={assetPath('IMG_0362.jpeg')} alt="A portrait of Forever in blue and white styling" />
              <figcaption><span>05</span> Meet the man behind the mic.</figcaption>
            </figure>
          </div>
          <div className="quote-row reveal-item" data-reveal="fade">
            <Sparkles size={22} strokeWidth={1.5} />
            <p>“I am a comedian and I am very funny.”</p>
            <span>— FOREVER</span>
          </div>
        </section>

        <section className="connect-section" id="connect">
          <div className="connect-inner page-width">
            <div className="connect-heading reveal-item" data-reveal="up">
              <p className="eyebrow">Keep in touch</p>
              <h2>Follow the<br /><em>funny.</em></h2>
            </div>
            <div className="connect-copy reveal-item reveal-delay-1" data-reveal="up">
              <p>Show announcements, behind-the-scenes moments, and a little trouble in between. Find Forever where the laughter lives.</p>
              <div className="social-list">
                {socialLinks.map(({ label, handle, href, icon: Icon }) => (
                  <a className="social-row" href={href} key={label} target="_blank" rel="noreferrer">
                    <span className="social-icon"><Icon size={18} strokeWidth={1.6} /></span>
                    <span><strong>{label}</strong><small>{handle}</small></span>
                    <ArrowUpRight className="social-arrow" size={17} strokeWidth={1.8} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top page-width">
          <div className="footer-mark">
            <img src={assetPath('IMG_0045.png')} alt="Expertise Entertainments and Events" />
          </div>
          <div className="footer-side">
            <p>Laugh now.<br />Remember forever.</p>
            <a href="#home" className="back-to-top">Back to top <ArrowUpRight size={16} /></a>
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

function App() {
  const isAboutPage = window.location.pathname.replace(/\/+$/, '') === '/about';
  return isAboutPage ? <AboutPage /> : <HomePage />;
}

export default App;
