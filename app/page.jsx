"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Heart,
  Moon,
  Music,
  Pause,
  Play,
  Sparkles,
  Sun,
  Volume2
} from "lucide-react";

const timeline = [
  {
    title: "First Words",
    text: "She repeats words thousands of times so one tiny voice can say Mama for the first time.",
    icon: "Ma",
    image: "/images/timeline-words.png"
  },
  {
    title: "First Steps",
    text: "She bends, holds, waits, and cheers until little feet begin to trust the floor.",
    icon: "01",
    image: "/images/timeline-steps.png"
  },
  {
    title: "Every Meal",
    text: "She turns hunger into comfort, feeding the body and quietly feeding courage too.",
    icon: "03",
    image: "/images/timeline-meal.png"
  },
  {
    title: "Sick Nights",
    text: "She stays awake beside every fever, trading her rest for one peaceful breath.",
    icon: "04",
    image: "/images/timeline-sick.png"
  },
  {
    title: "Big Dreams",
    text: "She believes before anyone claps, becoming the first audience to every future.",
    icon: "05",
    image: "/images/timeline-dreams.png"
  }
];

const gallery = [
  ["Morning Lullaby", "A sleepy smile held in warm arms.", "tall", "/images/mother-hero.png"],
  ["First Birthday", "Tiny hands, cake crumbs, a room full of love.", "wide", "/images/mother-sunset.png"],
  ["Rainy Window", "Stories told while the world turns silver outside.", "", "/images/gallery-rainy.png"],
  ["School Morning", "A ribbon, a lunchbox, and one last proud look.", "tall", "/images/gallery-school.png"],
  ["Festival Lights", "Home glowing brighter because she is there.", "", "/images/gallery-festival.png"],
  ["After A Fall", "The kind of hug that teaches pain to pass.", "wide", "/images/gallery-fall.png"]
];

const quotes = [
  "She hides her pain so her child can smile.",
  "She stays awake so her child can sleep peacefully.",
  "She gives without counting and loves without condition."
];

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, index) => ({
        id: index,
        left: `${(index * 37 + 11) % 100}%`,
        top: `${(index * 53 + 17) % 100}%`,
        delay: ((index * 19) % 50) / 10,
        size: 4 + ((index * 29) % 10),
        duration: 7 + ((index * 23) % 8)
      })),
    []
  );

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`
          }}
        />
      ))}
    </div>
  );
}

function MotherIllustration({ variant = "rose" }) {
  return (
    <div className={`mother-art ${variant}`} aria-label="Mother holding child illustration">
      <div className="halo" />
      <div className="mother-head" />
      <div className="mother-hair" />
      <div className="mother-body" />
      <div className="baby-head" />
      <div className="baby-body" />
      <div className="embrace one" />
      <div className="embrace two" />
      <div className="shine s1" />
      <div className="shine s2" />
    </div>
  );
}

function PhotoFrame({ image, label, tone = "rose" }) {
  return (
    <div className={`photo-frame ${tone}`} aria-label={label}>
      <div className="photo-frame-image" style={{ backgroundImage: `url(${image})` }} />
      <div className="photo-sheen" />
    </div>
  );
}

function MusicToggle({ enabled, onToggle }) {
  return (
    <button className="round-control" onClick={onToggle} aria-label="Toggle piano ambience">
      {enabled ? <Pause size={18} /> : <Music size={18} />}
    </button>
  );
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [music, setMusic] = useState(false);
  const [clickHearts, setClickHearts] = useState([]);
  const [love, setLove] = useState(0);
  const audioRef = useRef(null);
  const cursorRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.23], [1, 0.25]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%"
            }
          }
        );
      });
    });

    return () => {
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const move = (event) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLove((value) => (value >= 999999 ? 999999 : value + 7777));
    }, 55);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    if (music) {
      audioRef.current.play().catch(() => setMusic(false));
    } else {
      audioRef.current.pause();
    }
  }, [music]);

  const handleClick = (event) => {
    const heart = {
      id: `${Date.now()}-${Math.random()}`,
      x: event.clientX,
      y: event.clientY
    };
    setClickHearts((items) => [...items, heart]);
    setTimeout(() => {
      setClickHearts((items) => items.filter((item) => item.id !== heart.id));
    }, 1200);
  };

  return (
    <main className={dark ? "site dark" : "site"} onClick={handleClick}>
      <motion.div className="progress" style={{ scaleX }} />
      <div className="cursor-glow" ref={cursorRef} />
      <FloatingParticles />
      {clickHearts.map((heart) => (
        <span
          className="click-heart"
          key={heart.id}
          style={{ left: heart.x, top: heart.y }}
          aria-hidden="true"
        >
          <Heart size={22} fill="currentColor" />
        </span>
      ))}

      <audio ref={audioRef} loop preload="none">
        <source
          src="https://cdn.pixabay.com/download/audio/2022/03/15/audio_6f2fb74881.mp3?filename=soft-piano-100-bpm-121529.mp3"
          type="audio/mpeg"
        />
      </audio>

      <div className="floating-controls" onClick={(event) => event.stopPropagation()}>
        <MusicToggle enabled={music} onToggle={() => setMusic((value) => !value)} />
        <button className="round-control" onClick={() => setDark((value) => !value)} aria-label="Toggle emotional mode">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <section className="hero section">
        <motion.div className="hero-visual" style={{ y: heroY, opacity: heroOpacity }}>
          <div className="aurora a" />
          <div className="aurora b" />
          <PhotoFrame image="/images/mother-hero-bright.png" label="Realistic mother holding baby" />
          <div className="heart-orbit">
            <Heart />
            <Sparkles />
            <Heart />
          </div>
        </motion.div>
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <span className="eyebrow">A Mother&apos;s Day Tribute</span>
          <h1>Mother - The First Home of Every Child</h1>
          <p>She teaches us how to speak, walk, smile, love, and live.</p>
          <a className="glow-button" href="#story" onClick={(event) => event.stopPropagation()}>
            <Volume2 size={18} />
            Scroll to Feel the Story
          </a>
        </motion.div>
      </section>

      <section className="story section" id="story">
        <div className="split reveal">
          <div className="glass-art">
            <PhotoFrame image="/images/mother-hero.png" label="Mother caring for child" tone="cream" />
          </div>
          <div className="copy-card">
            <span className="eyebrow">Who Is A Mother?</span>
            <h2>The first teacher, the first friend, the first protector.</h2>
            <p>
              Before the world knows us, a mother already loves us. She learns the language of our tears,
              celebrates every small sound, and turns ordinary rooms into places where a child feels safe
              enough to become.
            </p>
          </div>
        </div>
      </section>

      <section className="timeline section">
        <div className="section-heading reveal">
          <span className="eyebrow">How She Teaches</span>
          <h2>Love becomes a thousand small lessons.</h2>
        </div>
        <div className="timeline-grid">
          {timeline.map((item, index) => (
            <motion.article
              className="timeline-card reveal"
              key={item.title}
              whileHover={{ y: -10, rotate: index % 2 ? -1 : 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="card-icon">{item.icon}</div>
              <div className="mini-photo" style={{ backgroundImage: `url(${item.image})` }} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="sacrifices section">
        <div className="rain" aria-hidden="true" />
        <div className="quote-stage reveal">
          <span className="eyebrow">Mother&apos;s Sacrifices</span>
          {quotes.map((quote, index) => (
            <motion.blockquote
              key={quote}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              {quote}
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section className="gallery-section section">
        <div className="section-heading reveal">
          <span className="eyebrow">Memories Gallery</span>
          <h2>Scenes that stay warm for a lifetime.</h2>
        </div>
        <div className="gallery">
          {gallery.map(([title, caption, size, image], index) => (
            <motion.article
              className={`memory ${size} reveal`}
              key={title}
              whileHover={{ scale: 1.025 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
            >
              <div
                className={`memory-art m${index + 1}`}
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.04), rgba(53,25,35,0.2)), url(${image})`
                }}
              />
              <div>
                <h3>{title}</h3>
                <p>{caption}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="love-counter section">
        <div className="counter-card reveal">
          <Heart className="pulse-heart" size={72} fill="currentColor" />
          <span className="eyebrow">Interactive Love Counter</span>
          <h2>A mother&apos;s love has no limit.</h2>
          <div className="counter">{love.toLocaleString()}+</div>
        </div>
      </section>

      <section className="finale section">
        <div className="clouds" aria-hidden="true" />
        <div className="final-copy reveal">
          <h2>No language can describe a mother&apos;s love.</h2>
          <p>Happy Mother&apos;s Day</p>
        </div>
      </section>
    </main>
  );
}
