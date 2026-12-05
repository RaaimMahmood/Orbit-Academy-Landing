import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CloudCog, Github, Layers3, Linkedin, Mail,
  MapPin, Menu, MessageCircle, Monitor, Phone,
  Sparkles, X,
} from 'lucide-react';
import { courses, type CourseCategory } from './data/courses';
import { institute } from './data/institute';

const categories: CourseCategory[] = [
  'Design & Creative',
  'Technology & Development',
  'Business & E-Commerce',
  'Professional & Foundational',
];

const logoSrc = `${import.meta.env.BASE_URL}logo.jpeg`;

const navLinks = [
  ['Courses', '#courses'],
  ['The academy', '#about'],
  ['Why Orbit', '#why'],
  ['Visit us', '#contact'],
];

const features = [
  ['01', 'Learn by doing', 'Clear, applied learning that turns new concepts into skills you can actually use.', Monitor],
  ['02', 'Built for what’s next', 'Explore subjects connected to today’s creative, technical, and professional worlds.', CloudCog],
  ['03', 'A path that fits you', 'Choose from design, development, business, computing, and foundational subjects.', Layers3],
  ['04', 'Confidence through practice', 'Build confidence with the tools and ideas shaping modern work and communication.', Sparkles],
] as const;

const whatsappUrl = (course?: string) =>
  `${institute.whatsapp}?text=${encodeURIComponent(
    course
      ? `Hello Sir Adnan, I would like to enquire about admissions for ${course}.`
      : 'Hello Sir Adnan, I would like to enquire about course admissions.',
  )}`;

const courseArtPalettes = [
  { paper: '#e9dfcb', ink: '#283b34', accent: '#e96847', second: '#bfd87f' },
  { paper: '#1d302b', ink: '#12211e', accent: '#c5f36c', second: '#f36a45' },
  { paper: '#dddcd0', ink: '#24352f', accent: '#ec6948', second: '#d8b869' },
  { paper: '#ddc78d', ink: '#283c35', accent: '#f36a45', second: '#f4edda' },
  { paper: '#1b302a', ink: '#0f201c', accent: '#c5f36c', second: '#e8e0cb' },
  { paper: '#e7ddd0', ink: '#293c36', accent: '#e96847', second: '#c3d6a0' },
  { paper: '#26372e', ink: '#14231d', accent: '#f36a45', second: '#d9c181' },
  { paper: '#d4ded2', ink: '#23413a', accent: '#d96042', second: '#f4edda' },
  { paper: '#e9ddc6', ink: '#263a34', accent: '#e96847', second: '#c8d891' },
  { paper: '#142b27', ink: '#0b1c19', accent: '#c5f36c', second: '#f36a45' },
  { paper: '#cfdbd0', ink: '#204039', accent: '#e96847', second: '#f4edda' },
  { paper: '#e5d2a7', ink: '#263b34', accent: '#e96847', second: '#bfd87f' },
];

function CourseArtwork({ index }: { index: number }) {
  const palette = courseArtPalettes[index];
  const gridId = `course-art-grid-${index}`;
  const number = String(index + 1).padStart(2, '0');

  return (
    <svg className="course-artwork" viewBox="0 0 480 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id={gridId} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke={palette.ink} strokeOpacity=".12" />
        </pattern>
      </defs>
      <rect width="480" height="190" fill={palette.paper} />
      <rect width="480" height="190" fill={`url(#${gridId})`} />
      <g strokeLinecap="round" strokeLinejoin="round">
        {index === 0 && (
          <>
            <path d="M67 146V45h159" fill="none" stroke={palette.ink} strokeOpacity=".3" strokeWidth="2" />
            <rect x="202" y="24" width="190" height="139" fill={palette.second} transform="rotate(4 202 24)" />
            <path d="M228 132c16-48 54-61 91-37 27 17 51 9 75-31" fill="none" stroke={palette.ink} strokeWidth="8" />
            <circle cx="320" cy="79" r="37" fill={palette.accent} />
            <path d="M235 53h64m76 75h24" stroke={palette.paper} strokeWidth="4" />
            <circle cx="162" cy="126" r="8" fill={palette.accent} />
          </>
        )}
        {index === 1 && (
          <>
            <path d="M102 143h266M112 143V96h34v47m21 0V70h34v73m21 0V51h34v92m21 0V83h34v60" fill="none" stroke={palette.second} strokeWidth="5" />
            <path d="m112 81 53-26 49 12 74-35 79 15" fill="none" stroke={palette.accent} strokeWidth="4" />
            <circle cx="287" cy="32" r="6" fill={palette.accent} />
            <circle cx="365" cy="47" r="4" fill={palette.accent} />
            <path d="M66 39h28M66 49h17M395 117h25" stroke={palette.paper} strokeOpacity=".7" strokeWidth="2" />
          </>
        )}
        {index === 2 && (
          <>
            <rect x="76" y="30" width="328" height="111" fill={palette.ink} />
            <path d="M76 30h328l-32 28H108L76 30Z" fill={palette.accent} />
            <path d="m112 30 25 28m32-28 25 28m32-28 25 28m32-28 25 28m32-28 25 28" stroke={palette.paper} strokeOpacity=".75" strokeWidth="3" />
            <rect x="108" y="69" width="264" height="54" fill={palette.second} />
            <path d="m225 77 48 19-48 19V77Z" fill={palette.ink} />
            <path d="M78 157h326M125 151v13m224-13v13" stroke={palette.ink} strokeWidth="3" />
            <path d="M202 158v-9m14 9v-16m14 16v-10m14 10v-20m14 20v-12m14 12v-8m14 8v-18m14 18v-11" stroke={palette.accent} strokeWidth="3" />
          </>
        )}
        {index === 3 && (
          <>
            <rect x="116" y="27" width="206" height="119" rx="5" fill={palette.ink} />
            <rect x="127" y="38" width="184" height="91" fill={palette.paper} />
            <path d="M166 63h106M166 78h73M166 94h91" stroke={palette.ink} strokeOpacity=".45" strokeWidth="4" />
            <circle cx="290" cy="47" r="4" fill={palette.accent} />
            <path d="M215 146v12m-48 0h96m-77-12h57l19 12h-94l19-12Z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="m355 71 42 39-41 36-39-39 38-36Z" fill={palette.accent} />
            <path d="m342 108 11 11 19-25" fill="none" stroke={palette.paper} strokeWidth="5" />
          </>
        )}
        {index === 4 && (
          <>
            <path d="m240 26 94 32v48c0 34-38 61-94 79-56-18-94-45-94-79V58l94-32Z" fill={palette.second} stroke={palette.accent} strokeWidth="4" />
            <path d="m240 46 72 24v35c0 26-28 47-72 63-44-16-72-37-72-63V70l72-24Z" fill={palette.ink} />
            <rect x="221" y="82" width="38" height="32" rx="5" fill={palette.accent} />
            <path d="M229 82V71a11 11 0 0 1 22 0v11m-11 11v8" fill="none" stroke={palette.paper} strokeWidth="4" />
            <circle cx="129" cy="48" r="5" fill={palette.accent} />
            <circle cx="352" cy="133" r="4" fill={palette.second} />
          </>
        )}
        {index === 5 && (
          <>
            <rect x="87" y="28" width="307" height="135" fill={palette.paper} stroke={palette.ink} strokeWidth="3" />
            <path d="M87 28h307v22H87z" fill={palette.ink} />
            <circle cx="105" cy="39" r="4" fill={palette.accent} />
            <circle cx="120" cy="39" r="4" fill={palette.second} />
            <path d="M126 81h48m-48 17h77m-77 17h35" stroke={palette.accent} strokeWidth="6" />
            <path d="m231 77 24 21-24 21m60-42-24 21 24 21m15-3 15-37" fill="none" stroke={palette.ink} strokeWidth="5" />
            <rect x="329" y="67" width="44" height="68" fill={palette.second} />
            <path d="M340 81h22m-22 12h22m-22 12h14" stroke={palette.ink} strokeWidth="3" />
          </>
        )}
        {index === 6 && (
          <>
            <path d="m129 76 109-49 112 49-110 50-111-50Z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="m129 76 111 50v50L129 125V76Zm221 0-110 50v50l110-51V76Z" fill={palette.accent} stroke={palette.ink} strokeWidth="3" />
            <path d="m238 27 1 99m1 0v50m-49-75 1 48m97-47-1 48" stroke={palette.paper} strokeWidth="5" />
            <path d="M307 39h79v81h-79z" fill={palette.paper} stroke={palette.ink} strokeWidth="3" />
            <path d="M324 65V57a22 22 0 0 1 44 0v8m-50 0h56v43h-56z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
          </>
        )}
        {index === 7 && (
          <>
            <path d="m107 149 108-58h150l-109 59H107Z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="M129 137V84l52-28v53l-52 28Zm57 11V96l47-25v52l-47 25Zm62-9V82l49-26v56l-49 27Z" fill={palette.paper} stroke={palette.ink} strokeWidth="3" />
            <path d="M181 56h184l-22 35H215l-34-35Z" fill="none" stroke={palette.accent} strokeWidth="4" />
            <path d="M113 159h277M155 168h198" stroke={palette.ink} strokeOpacity=".55" strokeWidth="2" />
            <path d="M145 48h40m-20-20v40m200 80h28" stroke={palette.accent} strokeWidth="3" />
          </>
        )}
        {index === 8 && (
          <>
            <path d="M106 39h150v74H168l-35 30v-30h-27V39Zm113 65h155v48h-31v20l-28-20h-96v-48Z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="M140 68h74m-74 17h52" stroke={palette.accent} strokeWidth="5" />
            <path d="M275 126h10m10-11v23m11-31v39m11-26v13m11-21v29m11-13v7" stroke={palette.accent} strokeWidth="4" />
            <path d="M367 43v30m-15-15h30" stroke={palette.ink} strokeWidth="3" />
            <circle cx="367" cy="58" r="24" fill="none" stroke={palette.accent} strokeWidth="2" />
          </>
        )}
        {index === 9 && (
          <>
            <path d="M141 52 224 87l71-51m-71 51 94 52m-94-52-54 76m125-127 69 41m-15 62 15-62m-15 62-93-11" stroke={palette.second} strokeOpacity=".85" strokeWidth="3" />
            <circle cx="224" cy="87" r="25" fill={palette.accent} />
            <circle cx="224" cy="87" r="8" fill={palette.paper} />
            <circle cx="141" cy="52" r="9" fill={palette.second} />
            <circle cx="295" cy="36" r="11" fill={palette.accent} />
            <circle cx="318" cy="139" r="10" fill={palette.second} />
            <circle cx="170" cy="163" r="8" fill={palette.accent} />
            <circle cx="358" cy="77" r="7" fill={palette.paper} />
            <circle cx="343" cy="139" r="6" fill={palette.paper} />
          </>
        )}
        {index === 10 && (
          <>
            <path d="M155 136c-23 0-41-17-41-38 0-20 17-37 38-38 11-27 37-45 67-45 35 0 63 25 69 57 25 1 45 21 45 46 0 26-21 47-47 47H155v-29Z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="M185 103h35l24-27 28 51 26-24h25" fill="none" stroke={palette.accent} strokeWidth="4" />
            <circle cx="220" cy="103" r="5" fill={palette.ink} />
            <circle cx="244" cy="76" r="5" fill={palette.ink} />
            <circle cx="272" cy="127" r="5" fill={palette.ink} />
            <circle cx="323" cy="103" r="5" fill={palette.ink} />
            <path d="M369 42v19m-9-9h18" stroke={palette.accent} strokeWidth="3" />
          </>
        )}
        {index === 11 && (
          <>
            <path d="M115 57h224l-20 87H115z" fill={palette.second} stroke={palette.ink} strokeWidth="3" />
            <path d="M339 57h35v87h-55l20-87Z" fill={palette.accent} stroke={palette.ink} strokeWidth="3" />
            <path d="M133 74h143m-143 15h121m-121 15h92" stroke={palette.ink} strokeOpacity=".65" strokeWidth="3" />
            <path d="m289 88 22 22 42-49" fill="none" stroke={palette.ink} strokeWidth="5" />
            <path d="m180 35 56-23 55 23-55 24-56-24Z" fill={palette.accent} stroke={palette.ink} strokeWidth="3" />
            <path d="M236 59v26m-26 58v20m94-20v20" stroke={palette.ink} strokeWidth="3" />
            <circle cx="210" cy="163" r="7" fill={palette.accent} />
            <circle cx="304" cy="163" r="7" fill={palette.accent} />
          </>
        )}
      </g>
      <path d="M18 18h16m-16 0v16m444-16h-16m16 0v16M18 172h16m-16 0v-16m444 16h-16m16 0v-16" fill="none" stroke={palette.ink} strokeOpacity=".55" strokeWidth="2" />
      <text x="24" y="160" fill={palette.ink} fillOpacity=".72" fontFamily="monospace" fontSize="8" letterSpacing="2">FIELD STUDY / {number}</text>
      <text x="456" y="160" textAnchor="end" fill={palette.ink} fillOpacity=".55" fontFamily="monospace" fontSize="8" letterSpacing="1.5">ORBIT — LEARNING UNIT</text>
    </svg>
  );
}

function HeroArtwork() {
  return (
    <svg className="hero-artwork" viewBox="0 0 640 680" fill="none" aria-hidden="true">
      <defs>
        <pattern id="aperture-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" stroke="currentColor" strokeOpacity=".2" />
        </pattern>
        <linearGradient id="aperture-fill" x1="120" y1="110" x2="510" y2="580" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C5F36C" stopOpacity=".22" />
          <stop offset="1" stopColor="#C5F36C" stopOpacity=".02" />
        </linearGradient>
      </defs>
      <path d="M320 34 568 177v286L320 606 72 463V177L320 34Z" fill="url(#aperture-fill)" />
      <path d="M320 34 568 177v286L320 606 72 463V177L320 34Z" stroke="currentColor" strokeOpacity=".72" />
      <path d="M320 85 521 201v238L320 555 119 439V201L320 85Z" stroke="currentColor" strokeOpacity=".35" />
      <path d="M320 145 468 230v180l-148 85-148-85V230l148-85Z" stroke="currentColor" strokeOpacity=".56" />
      <path d="M320 34v110m0 341v121M72 177l95 55m286 166 115 65M568 177l-95 55m-286 166L72 463" stroke="currentColor" strokeOpacity=".28" />
      <path d="M202 271h236v138H202z" fill="#C5F36C" fillOpacity=".08" stroke="#C5F36C" strokeOpacity=".78" />
      <path d="M236 306h168M236 332h115M236 358h144M236 384h78" stroke="currentColor" strokeOpacity=".56" />
      <path d="M319 271v-80m0 218v69" stroke="#F36A45" strokeWidth="2" />
      <path d="M202 340h-79m315 0h79" stroke="#F36A45" strokeWidth="2" />
      <circle cx="320" cy="340" r="7" fill="#F36A45" />
      <circle cx="320" cy="340" r="18" stroke="#F36A45" strokeOpacity=".48" />
      <path d="M72 156v21h21M547 177h21v-21M72 484v-21h21m454 0h21v21" stroke="#C5F36C" strokeWidth="2" />
      <path d="M72 177h496M72 463h496" stroke="url(#aperture-grid)" />
      <text x="84" y="130" fill="currentColor" fillOpacity=".65" fontFamily="monospace" fontSize="10" letterSpacing="2">FIELD / 01</text>
      <text x="430" y="530" fill="currentColor" fillOpacity=".65" fontFamily="monospace" fontSize="10" letterSpacing="2">ORBIT — 33°41'N</text>
    </svg>
  );
}

function OrbitSystem() {
  return (
    <div className="hero-orbit-system" aria-hidden="true">
      <span className="orbit-track orbit-track-one"><i /></span>
      <span className="orbit-track orbit-track-two"><i /></span>
      <span className="orbit-track orbit-track-three"><i /></span>
    </div>
  );
}

function MapArtwork() {
  return (
    <svg className="map-artwork" viewBox="0 0 720 510" fill="none" aria-hidden="true">
      <path d="M-20 92 740 420M-20 182 740 510M38-20l-75 550M167-20 92 530M296-20l-75 550M425-20l-75 550M554-20l-75 550M683-20l-75 550M-20 318 740-10" stroke="currentColor" strokeOpacity=".18" strokeWidth="2" />
      <path d="m-20 246 168-24 68 31 91-11 60 41 80-10 89 43 204-39M-20 388l154-30 93 47 108-22 71 34 97-12 88 47 149-23" stroke="currentColor" strokeOpacity=".42" strokeWidth="5" />
      <path d="M165 42 286 94l-25 91 103 58 16 113 133 38 31 93" stroke="#F36A45" strokeWidth="3" strokeDasharray="8 10" />
      <path d="M411 255c0-23 18-41 41-41s41 18 41 41c0 31-41 76-41 76s-41-45-41-76Z" fill="#C5F36C" />
      <circle cx="452" cy="255" r="13" fill="#18201C" />
      <path d="M410 380h238M410 390h178" stroke="currentColor" strokeOpacity=".24" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CourseCategory | 'All'>('All');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer: IntersectionObserver | null = null;
    let heroObserver: IntersectionObserver | null = null;

    const hero = document.querySelector('.hero');
    if ('IntersectionObserver' in window && hero) {
      heroObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting));
      });
      heroObserver.observe(hero);
    }

    if (!reducedMotion && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('motion-ready');
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
      document.querySelectorAll('[data-reveal]').forEach((element) => observer?.observe(element));
    }

    let scrollFrame = 0;
    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        scrollFrame = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      heroObserver?.disconnect();
      hero?.classList.remove('is-offscreen');
      document.documentElement.classList.remove('motion-ready');
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero');
    const title = document.querySelector<HTMLElement>('.hero-title');
    const titleWrap = document.querySelector<HTMLElement>('.hero-title-wrap');
    const canvas = document.querySelector<HTMLCanvasElement>('.hero-type-particles');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!hero || !title || !titleWrap || !canvas || reducedMotion || !finePointer) return;

    const context = canvas.getContext('2d');
    const mask = document.createElement('canvas');
    const maskContext = mask.getContext('2d', { willReadFrequently: true });
    if (!context || !maskContext) return;

    type Particle = {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      velocityX: number;
      velocityY: number;
      radius: number;
      color: string;
      diffusedAt: number | null;
    };

    const palette = ['#c5f36c', '#f36a45', '#18201c'];
    const particleLifetime = 500;
    const particleFadeDuration = 140;
    const particleMaxDisplacement = 34;
    let particles: Particle[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let pointerPending = false;
    let animationFrame = 0;
    let resizeFrame = 0;
    let active = true;

    const rebuildParticles = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.ceil(bounds.width));
      const height = Math.max(1, Math.ceil(bounds.height));
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.ceil(width * pixelRatio);
      canvas.height = Math.ceil(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      mask.width = width;
      mask.height = height;
      maskContext.clearRect(0, 0, width, height);

      Array.from(title.children).forEach((line) => {
        if (!(line instanceof HTMLElement)) return;
        const style = window.getComputedStyle(line);
        const lineBounds = line.getBoundingClientRect();
        const spacing = Number.parseFloat(style.letterSpacing) || 0;
        const isOutline = style.color === 'rgba(0, 0, 0, 0)' || style.color === 'transparent';

        maskContext.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        maskContext.textBaseline = 'alphabetic';
        maskContext.fillStyle = style.color;
        maskContext.strokeStyle = style.getPropertyValue('-webkit-text-stroke-color') || '#f7f5ec';
        maskContext.lineWidth = Number.parseFloat(style.getPropertyValue('-webkit-text-stroke-width')) || 1;

        let x = lineBounds.left - bounds.left;
        const baseline = lineBounds.top - bounds.top + Number.parseFloat(style.fontSize) * 0.73;
        for (const character of Array.from(line.textContent ?? '')) {
          if (isOutline) maskContext.strokeText(character, x, baseline);
          else maskContext.fillText(character, x, baseline);
          x += maskContext.measureText(character).width + spacing;
        }
      });

      const image = maskContext.getImageData(0, 0, width, height).data;
      const samples: Array<[number, number]> = [];
      let sampleCount = 0;
      for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
          if (image[(y * width + x) * 4 + 3] < 70) continue;
          sampleCount += 1;
          if (samples.length < 560) samples.push([x, y]);
          else {
            const replacement = Math.floor(Math.random() * sampleCount);
            if (replacement < samples.length) samples[replacement] = [x, y];
          }
        }
      }

      particles = samples.map(([x, y]) => ({
        x,
        y,
        baseX: x,
        baseY: y,
        velocityX: 0,
        velocityY: 0,
        radius: 1.5 + Math.random() * 1.4,
        color: palette[Math.floor(Math.random() * palette.length)],
        diffusedAt: null,
      }));
      context.clearRect(0, 0, width, height);
    };

    const animateParticles = () => {
      animationFrame = 0;
      const bounds = canvas.getBoundingClientRect();
      const width = bounds.width;
      const height = bounds.height;
      context.clearRect(0, 0, width, height);
      const now = performance.now();
      let particlesMoving = false;

      particles.forEach((particle) => {
        if (particle.diffusedAt !== null && now - particle.diffusedAt >= particleLifetime) {
          particle.x = particle.baseX;
          particle.y = particle.baseY;
          particle.velocityX = 0;
          particle.velocityY = 0;
          particle.diffusedAt = null;
          return;
        }

        const dx = particle.x - pointerX;
        const dy = particle.y - pointerY;
        const distance = Math.hypot(dx, dy);
        if (pointerPending && distance < 170) {
          if (particle.diffusedAt === null) particle.diffusedAt = now;
          const force = (1 - distance / 170) * 3.2;
          const directionX = distance > 0 ? dx / distance : 0;
          const directionY = distance > 0 ? dy / distance : -1;
          particle.velocityX += directionX * force;
          particle.velocityY += directionY * force;
        }

        particle.velocityX += (particle.baseX - particle.x) * 0.012;
        particle.velocityY += (particle.baseY - particle.y) * 0.012;
        particle.velocityX *= 0.95;
        particle.velocityY *= 0.95;
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        let displacement = Math.hypot(particle.baseX - particle.x, particle.baseY - particle.y);
        if (displacement > particleMaxDisplacement) {
          const scale = particleMaxDisplacement / displacement;
          particle.x = particle.baseX + (particle.x - particle.baseX) * scale;
          particle.y = particle.baseY + (particle.y - particle.baseY) * scale;
          particle.velocityX *= 0.5;
          particle.velocityY *= 0.5;
          displacement = particleMaxDisplacement;
        }
        const velocity = Math.hypot(particle.velocityX, particle.velocityY);
        if (displacement > 0.2 || velocity > 0.08) {
          particlesMoving = true;
        } else {
          particle.x = particle.baseX;
          particle.y = particle.baseY;
          particle.velocityX = 0;
          particle.velocityY = 0;
          particle.diffusedAt = null;
        }

        if (displacement > 0.65) {
          const age = particle.diffusedAt === null ? 0 : now - particle.diffusedAt;
          const fade = Math.max(0, Math.min(1, (particleLifetime - age) / particleFadeDuration));
          context.globalAlpha = Math.min(0.95, 0.35 + displacement / 22) * fade;
          context.fillStyle = particle.color;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fill();
        }
      });

      context.globalAlpha = 1;
      pointerPending = false;
      if (particlesMoving) animationFrame = window.requestAnimationFrame(animateParticles);
      else context.clearRect(0, 0, width, height);
    };

    const scheduleAnimation = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateParticles);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      pointerPending = pointerX > -170 && pointerX < bounds.width + 170
        && pointerY > -170 && pointerY < bounds.height + 170;
      if (pointerPending) scheduleAnimation();
    };
    const onPointerLeave = () => {
      pointerPending = false;
      scheduleAnimation();
    };
    const onResize = () => {
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        rebuildParticles();
      });
    };

    rebuildParticles();
    void document.fonts.ready.then(() => {
      if (active) rebuildParticles();
    });
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    return () => {
      active = false;
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(resizeFrame);
    };
  }, []);

  const visibleCourses = activeCategory === 'All'
    ? courses
    : courses.filter((course) => course.category === activeCategory);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="The Orbit Computer Academy home">
            <img src={logoSrc} alt={institute.name} />
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="header-cta" href={whatsappUrl()} target="_blank" rel="noreferrer">
            Talk to us <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} id="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>
          ))}
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
            WhatsApp enquiry <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-coordinate hero-coordinate-top" aria-hidden="true">33°41' N&nbsp; / &nbsp;73°04' E</div>
          <div className="hero-coordinate hero-coordinate-side" aria-hidden="true">A NEW KIND OF FIELD SCHOOL — EST. ISLAMABAD</div>
          <div className="hero-graphic" aria-hidden="true">
            <HeroArtwork />
            <OrbitSystem />
          </div>
          <div className="hero-inner">
            <div className="hero-kicker"><span className="live-mark" /> THE ORBIT COMPUTER ACADEMY <span className="kicker-rule" /> ISLAMABAD, PK</div>
            <div className="hero-title-wrap">
              <h1 className="hero-title">
                <span>MAKE</span>
                <span className="hero-title-middle">YOUR <em>NEXT</em></span>
                <span className="hero-title-last">MOVE<span className="hero-period">.</span></span>
              </h1>
              <canvas className="hero-type-particles" aria-hidden="true" />
            </div>
            <div className="hero-lower">
              <p>Practical skills for an unfamiliar future.<br />Start with what you’re curious about.</p>
              <div className="hero-actions">
                <a className="button button-lime" href="#courses">Find your course <ArrowDown size={17} /></a>
                <a className="hero-text-link" href="#about">Discover Orbit <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true"><span>01</span><i />04</div>
          <a className="hero-scroll" href="#about" aria-label="Scroll to discover the academy"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
        </section>

        <section className="intro-section" id="about">
          <div className="section-rail"><span>01 / THE ACADEMY</span><i /></div>
          <div className="intro-content">
            <p className="eyebrow eyebrow-dark" data-reveal>Curiosity is a direction.</p>
            <h2 className="intro-title" data-reveal>
              THE WORLD<br />DOESN’T WAIT.<br /><span>NEITHER SHOULD YOU.</span>
            </h2>
            <div className="intro-bottom" data-reveal>
              <p className="intro-lead">A computer academy for people ready to make their next move.</p>
              <div className="intro-copy">
                <p>The Orbit Computer Academy provides practical IT and professional training for learners seeking useful, relevant capabilities. Our course portfolio brings together creative, technical, business, and foundational pathways in one focused learning environment.</p>
                <p>We focus on clear guidance, purposeful learning, and the confidence to apply new skills in an increasingly digital world.</p>
                <a className="text-link text-link-dark" href="#courses">Explore the learning paths <ArrowRight size={17} /></a>
              </div>
            </div>
          </div>
          <div className="intro-stamp" aria-hidden="true"><span>FIELD NOTES</span><strong>01</strong><span>LEARN / APPLY / ADVANCE</span></div>
        </section>

        <section className="courses-section" id="courses">
          <div className="courses-header">
            <div className="section-rail section-rail-light"><span>02 / COURSE INDEX</span><i /></div>
            <div className="courses-heading">
              <div>
                <p className="eyebrow eyebrow-light" data-reveal>Choose a signal. Follow it.</p>
                <h2 data-reveal>TWELVE WAYS<br />TO <span>MOVE FORWARD.</span></h2>
              </div>
              <p className="courses-intro" data-reveal>Different starting points. The same potential. Find the subject that sparks something.</p>
            </div>
            <div className="course-filters" role="group" aria-label="Filter courses by category">
              <button
                type="button"
                className={`filter-button${activeCategory === 'All' ? ' is-active' : ''}`}
                aria-pressed={activeCategory === 'All'}
                onClick={() => setActiveCategory('All')}
              >All <span>12</span></button>
              {categories.map((category) => {
                const count = courses.filter((course) => course.category === category).length;
                return (
                  <button
                    type="button"
                    className={`filter-button${activeCategory === category ? ' is-active' : ''}`}
                    aria-pressed={activeCategory === category}
                    key={category}
                    onClick={() => setActiveCategory(category)}
                  >{category}<span>{String(count).padStart(2, '0')}</span></button>
                );
              })}
            </div>
          </div>

          <div className="course-grid" aria-live="polite">
            {visibleCourses.map((course) => {
              const courseIndex = courses.indexOf(course);
              const courseNumber = String(courseIndex + 1).padStart(2, '0');
              return (
                <article className="course-item" key={course.title}>
                  <div className="course-visual" aria-hidden="true">
                    <CourseArtwork index={courseIndex} />
                  </div>
                  <div className="course-copy">
                    <div className="course-meta"><span>{course.category}</span><span>{courseNumber} — 12</span></div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <a href={whatsappUrl(course.title)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${course.title}`}>
                      Enquire about this course <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="course-endnote"><span>END OF INDEX</span><span>12 / 12 PATHWAYS</span></div>
        </section>

        <section className="why-section" id="why">
          <div className="why-top">
            <div className="section-rail"><span>03 / WHY ORBIT</span><i /></div>
            <div className="why-heading">
              <p className="eyebrow eyebrow-dark" data-reveal>A little less theory. A lot more possibility.</p>
              <h2 data-reveal>LEARN IT.<br /><span>MAKE IT YOURS.</span></h2>
              <p className="why-intro" data-reveal>Useful skills aren’t just learned. They’re practiced, tested, and carried into whatever comes next.</p>
            </div>
            <div className="why-index" aria-hidden="true">WHY<br />ORBIT<span>03</span></div>
          </div>
          <div className="feature-list">
            {features.map(([number, title, copy, Icon]) => (
              <article className="feature-item" data-reveal key={number}>
                <span className="feature-number">{number}</span>
                <Icon className="feature-icon" size={26} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
                <ArrowUpRight className="feature-arrow" size={17} aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="why-baseline"><span>TOOLS CHANGE.</span><span>YOUR CURIOSITY IS THE CONSTANT.</span></div>
        </section>

        <section className="method-section" aria-label="The Orbit learning philosophy">
          <div className="method-topline"><span>04 / THE METHOD</span><span>LEARN BY MAKING</span></div>
          <div className="method-title-wrap">
            <p className="eyebrow eyebrow-light" data-reveal>Learning should go somewhere.</p>
            <h2 data-reveal>THINK.<br /><span>TRY.</span><br />TRANSFORM.</h2>
            <p className="method-copy" data-reveal>Communication. Technology. Creativity. Start wherever your curiosity takes you—and keep moving.</p>
          </div>
          <div className="method-diagram" aria-hidden="true">
            <div className="method-axis method-axis-one" />
            <div className="method-axis method-axis-two" />
            <div className="method-core"><span>YOU</span><i /></div>
            <span className="method-node method-node-one">01 / LEARN</span>
            <span className="method-node method-node-two">02 / APPLY</span>
            <span className="method-node method-node-three">03 / ADVANCE</span>
          </div>
          <div className="method-bottom"><span>IDEAS INTO ACTION</span><span>ONE SKILL AT A TIME <ArrowRight size={14} /></span></div>
        </section>

        <section className="enquiry-section">
          <div className="enquiry-number" aria-hidden="true">05</div>
          <div className="enquiry-content" data-reveal>
            <p className="eyebrow eyebrow-dark">Your next chapter starts here.</p>
            <h2>READY WHEN<br /><span>YOU ARE.</span></h2>
            <p>Choose a skill. Explore an opportunity. Take your first step.</p>
            <div className="enquiry-actions">
              <a className="button button-dark" href="#courses">Explore courses <ArrowRight size={17} /></a>
              <a className="button button-outline" href={`tel:${institute.phone}`}><Phone size={16} /> Call Orbit</a>
              <a className="button button-outline" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
            </div>
          </div>
          <div className="enquiry-side-note"><span>THE FIRST STEP</span><i /></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-rail"><span>06 / FIND ORBIT</span><i /></div>
          <div className="contact-heading">
            <div>
              <p className="eyebrow eyebrow-dark" data-reveal>Come say hello.</p>
              <h2 data-reveal>LET’S<br /><span>GET STARTED.</span></h2>
            </div>
            <p data-reveal>Questions about a course? We’d love to help you find your next direction.</p>
          </div>
          <div className="contact-layout">
            <div className="contact-details" data-reveal>
              <div className="contact-person"><span>YOUR POINT OF CONTACT</span><strong>{institute.contactPerson}</strong></div>
              <a className="contact-line" href={`tel:${institute.phone}`}><span>PHONE / WHATSAPP</span><strong>{institute.phoneDisplay}</strong><ArrowUpRight size={18} /></a>
              <div className="contact-line contact-address"><span>FIND THE ACADEMY</span><address>{institute.address}</address><MapPin size={18} /></div>
              <div className="contact-buttons">
                <a className="button button-dark" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Send an enquiry</a>
                <a className="contact-map-link" href={institute.maps} target="_blank" rel="noopener noreferrer">Open directions <ArrowUpRight size={16} /></a>
              </div>
            </div>
            <a className="map-panel" href={institute.maps} target="_blank" rel="noopener noreferrer" aria-label="Open Google Maps directions to The Orbit Computer Academy">
              <MapArtwork />
              <span className="map-coordinate">SOAN GARDENS / ISLAMABAD</span>
              <span className="map-caption"><span className="map-live"><i /> OPEN MAP</span><strong>KAYANI PLAZA<br />FIRST FLOOR</strong><ArrowUpRight size={20} /></span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-identity">
            <a className="footer-wordmark" href="#top" aria-label="The Orbit Computer Academy home">
              <img src={logoSrc} alt={institute.name} />
            </a>
            <p>Practical IT and professional training<br />for a changing digital world.</p>
          </div>
          <div className="footer-nav">
            <div><span>EXPLORE</span><a href="#courses">Course index</a><a href="#why">Why Orbit</a><a href="#about">The academy</a></div>
            <div><span>CONNECT</span><a href={`tel:${institute.phone}`}>{institute.phoneDisplay}</a><a href={institute.maps} target="_blank" rel="noopener noreferrer">Soan Gardens, Islamabad</a><a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp us</a></div>
          </div>
        </div>
        <div className="footer-big-type" aria-hidden="true">GO MAKE.</div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} {institute.name}</span>
          <a href="#top">BACK TO THE TOP <ArrowUpRight size={14} /></a>
        </div>
        <div className="footer-credit">
          <p>Designed &amp; Developed by <span>Raaim Mahmood</span></p>
          <nav aria-label="Developer links">
            <a href="https://github.com/RaaimMahmood" target="_blank" rel="noopener noreferrer" aria-label="Raaim Mahmood on GitHub"><Github size={14} /> GitHub</a>
            <a href="https://www.linkedin.com/in/raaimmahmood/" target="_blank" rel="noopener noreferrer" aria-label="Raaim Mahmood on LinkedIn"><Linkedin size={14} /> LinkedIn</a>
            <a href="mailto:raaim.mahmood@gmail.com" aria-label="Email Raaim Mahmood"><Mail size={14} /> Email</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

export default App;
