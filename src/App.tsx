import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, ArrowUpRight, Boxes, Check, Clapperboard, CloudCog, Code2,
  Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Megaphone, Menu,
  MessageCircle, MessagesSquare, Monitor, PenTool, Phone, ShieldCheck, ShoppingBag,
  Sparkles, X,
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

const logoImage = `${import.meta.env.BASE_URL}logo.jpeg`;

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

    const cursor = document.querySelector<HTMLElement>('.custom-cursor');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let cursorFrame = 0;
    let cursorX = 0;
    let cursorY = 0;
    let targetX = 0;
    let targetY = 0;
    let cursorPositioned = false;
    const placeCursor = () => {
      cursor?.style.setProperty('transform', `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`);
    };
    const animateCursor = () => {
      cursorX += (targetX - cursorX) * 0.2;
      cursorY += (targetY - cursorY) * 0.2;
      placeCursor();
      if (Math.abs(targetX - cursorX) > 0.15 || Math.abs(targetY - cursorY) > 0.15) {
        cursorFrame = requestAnimationFrame(animateCursor);
      } else {
        cursorFrame = 0;
      }
    };
    const hideCursor = () => {
      cursor?.classList.remove('is-visible', 'is-hovering');
      cursorPositioned = false;
      cancelAnimationFrame(cursorFrame);
      cursorFrame = 0;
    };
    const onCursorMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !cursor) return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!cursorPositioned) {
        cursorX = targetX;
        cursorY = targetY;
        cursorPositioned = true;
        placeCursor();
        cursor.classList.add('is-visible');
        return;
      }
      if (!cursorFrame) cursorFrame = requestAnimationFrame(animateCursor);
    };
    const onCursorOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a, button, [role="button"], input, textarea, select') : null;
      if (target) cursor?.classList.add('is-hovering');
    };
    const onCursorOut = (event: PointerEvent) => {
      const from = event.target instanceof Element ? event.target.closest('a, button, [role="button"], input, textarea, select') : null;
      const to = event.relatedTarget instanceof Element ? event.relatedTarget.closest('a, button, [role="button"], input, textarea, select') : null;
      if (from && from !== to) cursor?.classList.remove('is-hovering');
      if (!event.relatedTarget) hideCursor();
    };
    const cursorEnabled = Boolean(cursor && finePointer && !reducedMotion);
    if (cursorEnabled) {
      document.addEventListener('pointermove', onCursorMove, { passive: true });
      document.addEventListener('pointerover', onCursorOver);
      document.addEventListener('pointerout', onCursorOut);
      window.addEventListener('blur', hideCursor);
    }

    const hero = document.querySelector<HTMLElement>('.hero');
    const coursesSection = document.querySelector<HTMLElement>('.courses');
    const orbitField = hero?.querySelector<HTMLElement>('.hero-orbits');
    const orbitParticles = Array.from(orbitField?.querySelectorAll<HTMLElement>('.hero-orbit-track > i') ?? [])
      .map((element, index) => ({
        element,
        x: 0,
        y: 0,
        radius: 155 + index * 18,
        strength: 0.88 + (index % 3) * 0.1,
        displacement: 24 + index * 5,
        seedAngle: index * 2.399963,
      }));
    let particleFrame = 0;
    let particlePointerActive = false;
    let particlePointerX = 0;
    let particlePointerY = 0;
    let previousParticleTime = 0;
    const particleInteractionEnabled = Boolean(hero && orbitField && orbitParticles.length && finePointer && !reducedMotion);
    const animateParticles = (time: number) => {
      particleFrame = 0;
      const elapsed = previousParticleTime ? Math.min(time - previousParticleTime, 48) : 16;
      previousParticleTime = time;
      const easing = 1 - Math.exp(-elapsed / 95);
      let particlesReturning = false;

      orbitParticles.forEach((particle) => {
        const track = particle.element.parentElement;
        if (!track) return;
        const matrix = new DOMMatrixReadOnly(getComputedStyle(track).transform);
        const angle = Math.atan2(matrix.b, matrix.a);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const bounds = particle.element.getBoundingClientRect();
        const baseX = bounds.left + bounds.width / 2 - (cos * particle.x - sin * particle.y);
        const baseY = bounds.top + bounds.height / 2 - (sin * particle.x + cos * particle.y);
        const dx = baseX - particlePointerX;
        const dy = baseY - particlePointerY;
        const distance = Math.hypot(dx, dy);
        const proximity = particlePointerActive ? Math.max(0, 1 - distance / particle.radius) : 0;
        const falloff = proximity * proximity * (3 - 2 * proximity);
        const directionX = distance > 0.001 ? dx / distance : Math.cos(particle.seedAngle);
        const directionY = distance > 0.001 ? dy / distance : Math.sin(particle.seedAngle);
        const targetScreenX = directionX * particle.displacement * particle.strength * falloff;
        const targetScreenY = directionY * particle.displacement * particle.strength * falloff;
        const targetX = cos * targetScreenX + sin * targetScreenY;
        const targetY = -sin * targetScreenX + cos * targetScreenY;

        particle.x += (targetX - particle.x) * easing;
        particle.y += (targetY - particle.y) * easing;
        if (Math.abs(particle.x - targetX) < 0.04 && Math.abs(particle.y - targetY) < 0.04) {
          particle.x = targetX;
          particle.y = targetY;
        } else {
          particlesReturning = true;
        }
        particle.element.style.setProperty('--repel-x', `${particle.x.toFixed(2)}px`);
        particle.element.style.setProperty('--repel-y', `${particle.y.toFixed(2)}px`);
      });

      if (particlePointerActive || particlesReturning) {
        particleFrame = requestAnimationFrame(animateParticles);
      } else {
        previousParticleTime = 0;
      }
    };
    const scheduleParticleFrame = () => {
      if (!particleFrame) particleFrame = requestAnimationFrame(animateParticles);
    };
    const onOrbitPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        particlePointerActive = false;
      } else {
        particlePointerX = event.clientX;
        particlePointerY = event.clientY;
        particlePointerActive = true;
      }
      scheduleParticleFrame();
    };
    const onOrbitPointerLeave = () => {
      particlePointerActive = false;
      scheduleParticleFrame();
    };
    if (particleInteractionEnabled && hero) {
      hero.addEventListener('pointermove', onOrbitPointerMove, { passive: true });
      hero.addEventListener('pointerleave', onOrbitPointerLeave);
      window.addEventListener('blur', onOrbitPointerLeave);
    }

    let coursesLightFrame = 0;
    let coursesLightX = 0;
    let coursesLightY = 0;
    let coursesLightTargetX = 0;
    let coursesLightTargetY = 0;
    const coursesLightingEnabled = Boolean(coursesSection && finePointer && !reducedMotion);
    const animateCoursesLighting = () => {
      coursesLightFrame = 0;
      coursesLightX += (coursesLightTargetX - coursesLightX) * 0.14;
      coursesLightY += (coursesLightTargetY - coursesLightY) * 0.14;
      coursesSection?.style.setProperty('--courses-pointer-x', `${coursesLightX.toFixed(2)}px`);
      coursesSection?.style.setProperty('--courses-pointer-y', `${coursesLightY.toFixed(2)}px`);

      if (Math.abs(coursesLightTargetX - coursesLightX) > 0.08 || Math.abs(coursesLightTargetY - coursesLightY) > 0.08) {
        coursesLightFrame = requestAnimationFrame(animateCoursesLighting);
      }
    };
    const scheduleCoursesLighting = () => {
      if (!coursesLightFrame) coursesLightFrame = requestAnimationFrame(animateCoursesLighting);
    };
    const onCoursesPointerMove = (event: PointerEvent) => {
      if (!coursesSection || event.pointerType === 'touch') return;
      const bounds = coursesSection.getBoundingClientRect();
      coursesLightTargetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 16;
      coursesLightTargetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 16;
      scheduleCoursesLighting();
    };
    const resetCoursesLighting = () => {
      coursesLightTargetX = 0;
      coursesLightTargetY = 0;
      scheduleCoursesLighting();
    };
    if (coursesLightingEnabled && coursesSection) {
      coursesSection.addEventListener('pointermove', onCoursesPointerMove, { passive: true });
      coursesSection.addEventListener('pointerleave', resetCoursesLighting);
      window.addEventListener('blur', resetCoursesLighting);
    }

    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

    const animationContext = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo('[data-hero-item]',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 },
        );
        gsap.to('.hero-orbits', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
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
      if (cursorEnabled) {
        cancelAnimationFrame(cursorFrame);
        document.removeEventListener('pointermove', onCursorMove);
        document.removeEventListener('pointerover', onCursorOver);
        document.removeEventListener('pointerout', onCursorOut);
        window.removeEventListener('blur', hideCursor);
      }
      if (particleInteractionEnabled && hero) {
        cancelAnimationFrame(particleFrame);
        hero.removeEventListener('pointermove', onOrbitPointerMove);
        hero.removeEventListener('pointerleave', onOrbitPointerLeave);
        window.removeEventListener('blur', onOrbitPointerLeave);
      }
      if (coursesLightingEnabled && coursesSection) {
        cancelAnimationFrame(coursesLightFrame);
        coursesSection.removeEventListener('pointermove', onCoursesPointerMove);
        coursesSection.removeEventListener('pointerleave', resetCoursesLighting);
        window.removeEventListener('blur', resetCoursesLighting);
      }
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
      <div className="custom-cursor" aria-hidden="true" />
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="nav-inner">
          <a className="brand" href="#top" aria-label="The Orbit Computer Academy home">
            <img src={logoImage} alt="The Orbit Computer Academy" />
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
          <img className="hero-tech-background" src={`${import.meta.env.BASE_URL}hero-circuit.svg`} alt="" aria-hidden="true" />
          <div className="hero-orbits" aria-hidden="true">
            <span className="hero-orbit-track hero-orbit-track-one"><i /></span>
            <span className="hero-orbit-track hero-orbit-track-two"><i /></span>
            <span className="hero-orbit-track hero-orbit-track-three"><i /></span>
            <div className="hero-orb">
              <video
                className="hero-orb-video"
                src={`${import.meta.env.BASE_URL}gloiwngorb.mp4`}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
            </div>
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
              <p className="hero-mantra" data-hero-item>Learn. Apply. Advance.</p>
              <div className="hero-proof" data-hero-item>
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
          <img
            className="courses-artwork"
            src={`${import.meta.env.BASE_URL}courses-atmosphere.svg`}
            alt=""
            aria-hidden="true"
          />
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
                  <a className="button button-secondary" href={institute.maps} target="_blank" rel="noopener noreferrer"><MapPin size={18} /> Directions</a>
                </div>
              </div>
              <div className="map-card" data-reveal>
                <div className="map-grid" />
                <div className="map-route" aria-hidden="true" />
                <div className="map-pin"><MapPin size={25} /></div>
                <div className="map-label">
                  <Check size={16} />
                  <div><small>Visit us at</small><strong>Kayani Plaza, Soan Gardens</strong></div>
                  <a href={institute.maps} target="_blank" rel="noopener noreferrer" aria-label="Get directions to Orbit"><ArrowUpRight size={18} /></a>
                </div>
                <a className="map-open" href={institute.maps} target="_blank" rel="noopener noreferrer">Open in maps <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <img src={logoImage} alt="The Orbit Computer Academy" />
            <p>Practical IT and professional training for a changing digital world.</p>
          </div>
          <div className="footer-links">
            <div><small>Explore</small><a href="#courses">Courses</a><a href="#why">Why Orbit</a><a href="#about">About</a></div>
            <div><small>Contact</small><a href={`tel:${institute.phone}`}>{institute.phoneDisplay}</a><a href={institute.maps} target="_blank" rel="noopener noreferrer">Soan Gardens</a></div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} The Orbit Computer Academy</span>
          <a href="#top">Back to top <ArrowUpRight size={14} /></a>
        </div>
        <div className="container footer-credit">
          <p>Designed &amp; Developed by <span>Raaim Mahmood</span></p>
          <nav className="footer-socials" aria-label="Developer links">
            <a href="https://github.com/RaaimMahmood" target="_blank" rel="noopener noreferrer" aria-label="Raaim Mahmood on GitHub">
              <Github size={14} aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/raaimmahmood/" target="_blank" rel="noopener noreferrer" aria-label="Raaim Mahmood on LinkedIn">
              <Linkedin size={14} aria-hidden="true" /> LinkedIn
            </a>
            <a href="mailto:raaim.mahmood@gmail.com" aria-label="Email Raaim Mahmood">
              <Mail size={14} aria-hidden="true" /> Email
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;
