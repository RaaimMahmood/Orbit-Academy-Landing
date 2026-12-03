import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, ArrowUpRight, Boxes, Check, Clapperboard, CloudCog, Code2,
  GraduationCap, Layers3, MapPin, Megaphone, Menu, MessageCircle, MessagesSquare,
  Monitor, PenTool, Phone, ShieldCheck, ShoppingBag, Sparkles, X,
} from 'lucide-react';
import { courses, type CourseCategory } from './data/courses';
import { institute } from './data/institute';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, typeof PenTool> = {
  PenTool, Megaphone, Clapperboard, Monitor, ShieldCheck, Code2, ShoppingBag,
  Boxes, MessagesSquare, Sparkles, CloudCog, GraduationCap,
};

const categories: CourseCategory[] = [
  'Design & Creative',
  'Technology & Development',
  'Business & E-Commerce',
  'Professional & Foundational',
];

const whatsappUrl = (course?: string) =>
  `${institute.whatsapp}?text=${encodeURIComponent(
    course
      ? `Hello Sir Adnan, I would like to enquire about admissions for ${course}.`
      : 'Hello Sir Adnan, I would like to enquire about course admissions.',
  )}`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reducedMotion ? null : new Lenis({ duration: 1.1, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    };
    if (lenis) {
      frame = requestAnimationFrame(raf);
      lenis.on('scroll', ScrollTrigger.update);
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

    const animationContext = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo('[data-hero-item]',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 },
        );
        gsap.fromTo('.hero-photo', { clipPath: 'inset(0 0 100% 0)' }, {
          clipPath: 'inset(0 0 0% 0)', duration: 1.25, ease: 'power3.inOut', delay: 0.25,
        });
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.fromTo(element,
            { y: 32, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
              scrollTrigger: { trigger: element, start: 'top 88%', once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>('[data-image-reveal]').forEach((element) => {
          gsap.fromTo(element, { clipPath: 'inset(0 0 100% 0)' }, {
            clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 82%', once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
          gsap.to(element, {
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: element.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
        gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { scrub: true } });
      }
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      window.removeEventListener('scroll', onScroll);
      animationContext.revert();
    };
  }, []);

  const navLinks = [
    ['Courses', '#courses'],
    ['Why Orbit', '#why'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ];

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="The Orbit Computer Academy home">
            <img src="/logo.jpeg" alt="The Orbit Computer Academy" />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <a className="nav-cta" href={whatsappUrl()} target="_blank" rel="noreferrer">
            Enquire <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp Enquiry</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbits" aria-hidden="true">
            <span className="hero-orbit-track hero-orbit-track-one"><i /></span>
            <span className="hero-orbit-track hero-orbit-track-two"><i /></span>
            <span className="hero-orbit-track hero-orbit-track-three"><i /></span>
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow" data-hero-item><span /> The Orbit Computer Academy</p>
              <h1 className="hero-title">
                <span data-hero-item>Build skills.</span>
                <span className="hero-title-accent" data-hero-item>Create <em>opportunities.</em></span>
              </h1>
              <p className="hero-description" data-hero-item>
                Practical IT and professional training designed to help you develop relevant skills for a rapidly evolving digital world.
              </p>
              <div className="hero-actions" data-hero-item>
                <a className="button button-primary" href="#courses">Explore Courses <ArrowRight size={18} /></a>
                <a className="button button-quiet" href="#contact">Contact Us <ArrowUpRight size={17} /></a>
              </div>
              <div className="hero-index" data-hero-item><span>01 / 04</span><i /> Learn. Apply. Advance.</div>
            </div>
            <div className="hero-visual">
              <div className="hero-photo photo-frame" data-image-reveal>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=90"
                  alt="Students working together around a laptop"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-visual-footer">
                <div className="hero-note">
                  <span className="note-mark">O</span>
                  <p><strong>12 learning paths</strong><br />One next step, at a time.</p>
                  <ArrowUpRight size={18} />
                </div>
                <span className="hero-photo-caption">Curiosity is a good place to begin.</span>
              </div>
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>Scroll to discover</span><i /></a>
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-photo photo-frame" data-image-reveal>
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85"
                  alt="Learner exploring new ideas on a laptop"
                  loading="lazy"
                  data-parallax
                />
              </div>
              <div className="about-visual-footer">
                <div className="about-stamp"><span>THE</span><strong>ORBIT</strong><span>COMPUTER ACADEMY</span></div>
                <span className="image-index">01 — A place to begin</span>
              </div>
            </div>
            <div className="about-copy" data-reveal>
              <p className="eyebrow"><span /> (01) — About Orbit</p>
              <h2>More than learning.<br /><em>A new direction.</em></h2>
              <p>
                The Orbit Computer Academy provides practical IT and professional training for learners seeking useful, relevant capabilities. Our course portfolio brings together creative, technical, business, and foundational pathways in one focused learning environment.
              </p>
              <p>
                We focus on clear guidance, purposeful learning, and the confidence to apply new skills in an increasingly digital world.
              </p>
              <a className="text-link" href="#courses">Discover our courses <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="courses section" id="courses">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow"><span /> (02) — Course portfolio</p>
                <h2>Find your next<br /><em>way forward.</em></h2>
              </div>
              <p>Explore focused pathways across design, technology, business, and professional development.</p>
            </div>

            {categories.map((category, categoryIndex) => {
              const categoryCourses = courses.filter((course) => course.category === category);
              return (
                <section className="course-category" key={category} aria-labelledby={`category-${categoryIndex}`}>
                  <div className="category-label" data-reveal>
                    <span>{String(categoryIndex + 1).padStart(2, '0')}</span>
                    <h3 id={`category-${categoryIndex}`}>{category}</h3>
                    <span className="category-count">{String(categoryCourses.length).padStart(2, '0')} courses</span>
                  </div>
                    <div className="course-grid">
                      {categoryCourses.map((course) => {
                        const Icon = iconMap[course.icon] ?? Layers3;
                        return (
                          <article className="course-card" data-reveal key={course.title}>
                            <div className="course-card-image photo-frame">
                              <img src={course.image} alt={course.imageAlt} loading="lazy" />
                            </div>
                            <div className="course-card-copy">
                              <div className="course-card-meta">
                                <span>{String(courses.indexOf(course) + 1).padStart(2, '0')}</span>
                                <Icon size={20} strokeWidth={1.6} />
                              </div>
                              <h4>{course.title}</h4>
                              <p>{course.description}</p>
                              <a href={whatsappUrl(course.title)} target="_blank" rel="noreferrer">
                                Enquire about this course <ArrowUpRight size={17} />
                              </a>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                </section>
              );
            })}
          </div>
        </section>

        <section className="why section" id="why">
          <div className="container why-grid">
            <div className="why-heading" data-reveal>
              <p className="eyebrow"><span /> (03) — Why Orbit</p>
              <h2>Skills for the<br /><em>world ahead.</em></h2>
              <div className="why-aside">
                <span>Curiosity, meet possibility.</span>
                <ArrowUpRight size={19} />
              </div>
            </div>
            <div className="why-list">
              {[
                ['01', 'Practical skill development', 'Learn through a clear, applied approach that turns concepts into usable capabilities.', Monitor],
                ['02', 'Industry-relevant subjects', 'Explore subjects connected to today’s creative, technical, and professional environments.', CloudCog],
                ['03', 'Multiple learning pathways', 'Choose from design, development, business, computing, and foundational subjects.', Layers3],
                ['04', 'Technology-focused education', 'Build confidence in the tools and ideas shaping modern work and communication.', Sparkles],
              ].map(([number, title, copy, Icon]) => (
                <article className="why-item" data-reveal key={String(title)}>
                  <span>{String(number)}</span>
                  <div className="why-item-copy">
                    <h3>{String(title)}</h3>
                    <p>{String(copy)}</p>
                  </div>
                  <div className="why-icon">{typeof Icon === 'function' && <Icon size={22} />}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="learning" aria-label="Learning at Orbit">
          <div className="learning-image photo-frame" data-image-reveal>
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=85"
              alt="A team sharing ideas around a computer"
              loading="lazy"
              data-parallax
            />
          </div>
          <div className="learning-overlay">
            <p className="eyebrow"><span /> Learning philosophy</p>
            <h2>Learn skills.<br /><em>Create possibilities.</em></h2>
            <p>Communication. Technology. Creativity. Start wherever your curiosity takes you.</p>
          </div>
          <span className="learning-index">(04) — Make it yours</span>
        </section>

        <section className="cta section">
          <div className="cta-orbit" aria-hidden="true" />
          <div className="container cta-inner" data-reveal>
            <p className="eyebrow"><span /> Admissions enquiry</p>
            <h2>Your next chapter<br /><em>starts here.</em></h2>
            <p className="cta-copy">Choose a skill. Explore an opportunity. Take your first step.</p>
            <div className="cta-actions">
              <a className="button button-dark" href="#courses">Explore Courses <ArrowRight size={18} /></a>
              <a className="button button-outline" href={`tel:${institute.phone}`}><Phone size={17} /> Call Now</a>
              <a className="button button-white" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container">
            <div className="section-heading contact-heading" data-reveal>
              <div>
                <p className="eyebrow"><span /> (05) — Contact</p>
                <h2>Start a<br /><em>conversation.</em></h2>
              </div>
              <p>Tell us which skill you're curious about and what you'd like to know.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-card" data-reveal>
                <div className="contact-row">
                  <span>01</span>
                  <div><small>Contact person</small><strong>{institute.contactPerson}</strong></div>
                </div>
                <div className="contact-row">
                  <span>02</span>
                  <div><small>Phone</small><a href={`tel:${institute.phone}`}>{institute.phoneDisplay}</a></div>
                </div>
                <div className="contact-row">
                  <span>03</span>
                  <div><small>Address</small><address>{institute.address}</address></div>
                </div>
                <div className="contact-actions">
                  <a className="button button-primary" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp Enquiry</a>
                  <a className="button button-secondary" href={institute.maps} target="_blank" rel="noreferrer"><MapPin size={18} /> Directions</a>
                </div>
              </div>
              <div className="map-card" data-reveal>
                <div className="map-grid" />
                <div className="map-route" aria-hidden="true" />
                <div className="map-pin"><MapPin size={25} /></div>
                <div className="map-label">
                  <Check size={16} />
                  <div><small>Visit us at</small><strong>Kayani Plaza, Soan Gardens</strong></div>
                  <a href={institute.maps} target="_blank" rel="noreferrer" aria-label="Get directions to Orbit"><ArrowUpRight size={18} /></a>
                </div>
                <a className="map-open" href={institute.maps} target="_blank" rel="noreferrer">Open in maps <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <img src="/logo.jpeg" alt="The Orbit Computer Academy" />
            <p>Practical IT and professional training for a changing digital world.</p>
          </div>
          <div className="footer-links">
            <div><small>Explore</small><a href="#courses">Courses</a><a href="#why">Why Orbit</a><a href="#about">About</a></div>
            <div><small>Contact</small><a href={`tel:${institute.phone}`}>{institute.phoneDisplay}</a><a href={institute.maps} target="_blank" rel="noreferrer">Soan Gardens</a></div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} The Orbit Computer Academy</span>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>
    </>
  );
}

export default App;
