
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Gift, Flower2, Mail, Stars, ChevronDown } from "lucide-react";

const compliments = [
  "You make ordinary days feel a little more magical.",
  "Some people are sunshine. You’re the whole sky.",
  "Your presence is a lovely kind of calm.",
  "You deserve all the soft, beautiful things in life.",
  "Never forget how wonderfully one-of-a-kind you are.",
  "The world got a little prettier the day you arrived."
];

const notes = {
  "DAYDREAM": "Fresh pear • white tea • soft vanilla — a little sunshine in a bottle.",
  "PETAL POETRY": "Lily petals • tulip • clean musk — a garden after the rain.",
  "CLOUD NINE": "Bergamot • peony • cashmere woods — soft, dreamy and unforgettable."
};

const BIRTHDAY_TARGET = new Date(2026, 11, 18, 0, 0, 0);

function getCountdown() {
  const remaining = Math.max(0, BIRTHDAY_TARGET.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

function Flower({ type = "tulip", className = "" }) {
  if (type === "lily") return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden="true">
      <path d="M60 142 C60 105 55 70 62 42" fill="none" stroke="#6d9d82" strokeWidth="4" strokeLinecap="round"/>
      <path d="M58 112 C28 87 18 103 20 113 C35 124 48 119 58 112Z" fill="#8dbb9c"/>
      <path d="M62 90 C89 68 103 84 99 96 C83 106 72 100 62 90Z" fill="#79ad8d"/>
      <g transform="translate(60 39)">
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5"/>
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5" transform="rotate(60)"/>
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5" transform="rotate(120)"/>
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5" transform="rotate(180)"/>
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5" transform="rotate(240)"/>
        <path d="M0 0 C-28 -5 -38 -39 -20 -50 C-8 -52 -3 -25 0 0Z" fill="#fff9fb" stroke="#e7bfd2" strokeWidth="1.5" transform="rotate(300)"/>
        <circle r="7" fill="#e8c47e"/>
        <path d="M0 0 L-2 -25 M0 0 L12 -22 M0 0 L-13 -19" stroke="#d8ad62" strokeWidth="2" strokeLinecap="round"/>
      </g>
    </svg>
  );

  return (
    <svg className={className} viewBox="0 0 100 140" aria-hidden="true">
      <path d="M50 132 C49 97 52 64 50 32" fill="none" stroke="#719d82" strokeWidth="4" strokeLinecap="round"/>
      <path d="M49 102 C20 81 13 99 18 109 C32 117 42 111 49 102Z" fill="#8eb99b"/>
      <path d="M51 83 C76 64 88 79 83 91 C68 100 59 92 51 83Z" fill="#79a98b"/>
      <path d="M50 57 C31 45 28 22 43 13 C49 10 50 23 50 29 C50 15 56 5 63 12 C77 25 68 47 50 57Z" fill="#a9c8ed" stroke="#7fa7d5" strokeWidth="1.5"/>
      <path d="M50 57 C43 40 45 21 50 17 C55 26 57 42 50 57Z" fill="#d6e8fb"/>
      <path d="M50 57 C28 48 18 34 25 26 C36 20 47 38 50 57Z" fill="#bfd8f3" opacity=".9"/>
    </svg>
  );
}

function Perfume({ name, tint, cap, onClick }) {
  return (
    <motion.button className="perfume-wrap" whileHover={{ y: -8, rotate: -1 }} whileTap={{ scale: .97 }} onClick={onClick} aria-label={`Discover ${name} perfume`}>
      <span className="perfume-shadow"/>
      <span className={`bottle ${tint}`}>
        <span className="cap" style={{background: cap}}/>
        <span className="neck"/>
        <span className="glass-shine"/>
        <span className="bottle-label"><small>EAU DE PARFUM</small><b>{name}</b><i>ÉDITION FLORALE</i></span>
      </span>
      <span className="perfume-hint">tap to discover ✦</span>
    </motion.button>
  );
}

function App() {
  const [compliment, setCompliment] = useState("");
  const [flowerCount, setFlowerCount] = useState(0);
  const [giftOpen, setGiftOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [hearts, setHearts] = useState(0);
  const [perfumeNote, setPerfumeNote] = useState("");
  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const growFlower = () => setFlowerCount((n) => Math.min(n + 1, 12));
  const nextCompliment = () => setCompliment(compliments[Math.floor(Math.random() * compliments.length)]);

  return (
    <main>
      <div className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">a.</span> a little world for Aarohi</a>
      </div>

      <section className="hero" id="home">
        <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="eyebrow"><Sparkles size={14}/> THE MOST LOVELY CHAPTER</motion.div>
          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.12,duration:.8}}>Aarohi’s<br/><em>Chapter Twenty</em></motion.h1>
          <motion.p initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.8}}>A tiny corner of the internet, made of flowers, fragrance and all the little things that make you, you.</motion.p>
          <motion.a initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}} className="primary-link" href="#little-things">Step into your little world <span>↗</span></motion.a>
          <div className="hero-date">18 · 12 · TWENTY</div>
          <div className="birthday-countdown" aria-live="polite">
            {["days", "hours", "minutes", "seconds"].map((unit) => (
              <div className="countdown-unit" key={unit}>
                <strong>{String(countdown[unit]).padStart(2, "0")}</strong>
                <span>{unit}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-art">
          <div className="sun-disc"/>
          <div className="hero-polaroid">
            <div className="floral-art"><Flower type="tulip"/><Flower type="lily"/><Flower type="tulip"/></div>
            <div className="polaroid-caption">flowers for my favourite human ♡</div>
          </div>
          <div className="floating-note note-a">a little more magic ✦</div>
          <div className="floating-note note-b">made with love</div>
          <span className="sparkle s1">✧</span><span className="sparkle s2">✦</span><span className="sparkle s3">✧</span>
        </div>
        <a className="scroll-cue" href="#little-things"><ChevronDown size={16}/> SCROLL A LITTLE</a>
      </section>

      {/* LOVE STORY MUSIC - RIGHT BELOW HERO */}
      <section className="spotify-section section-pad">
        <div className="music-card">
          <div className="music-card-top">
            <span className="music-tag">A LITTLE SOUNDTRACK ♡</span>
            <span className="music-wave">♫</span>
          </div>
          <h2>A song for <em>your story.</em></h2>
          <p>Because every beautiful chapter deserves its own soundtrack.</p>
          <div className="music-player">
            <iframe
              title="Love Story - Taylor Swift"
              src="https://open.spotify.com/embed/track/3CeCwYWvdfXbZLXFhBrbnf?utm_source=generator"
              width="100%"
              height="152"
              style={{ borderRadius: "12px", border: 0 }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
          <span className="music-footer">LOVE STORY · TAYLOR SWIFT · ♡</span>
        </div>
      </section>

      <section className="intro section-pad" id="little-things">
        <div className="section-kicker">01 — A NOTE FOR YOU</div>
        <div className="intro-grid">
          <h2>Twenty looks<br/>like <em>you.</em></h2>
          <div className="intro-text"><p>Here’s to a new chapter filled with soft mornings, pretty surprises, beautiful places and dreams that find their way to you.</p><p className="handwritten">You deserve the whole bouquet. ♡</p></div>
        </div>
        <div className="flower-rule"><span/><Flower type="tulip"/><Flower type="lily"/><Flower type="tulip"/><span/></div>
      </section>

      <section className="garden-section section-pad">
        <div className="section-kicker">02 — A GARDEN, JUST FOR YOU</div>
        <div className="section-heading"><h2>A little bloom<br/><em>every time you tap.</em></h2><p>Tap the button and let your own tiny garden grow. Tulips and lilies, just because they're your favourites.</p></div>
        <div className="garden-card">
          <div className="garden-sky"><span className="garden-sun"/><span className="garden-cloud c1"/><span className="garden-cloud c2"/>
            <div className="garden-flowers">
              {Array.from({length:flowerCount}).map((_,i)=><motion.div key={i} initial={{scale:0, y:25, rotate:-15}} animate={{scale:1,y:0,rotate:(i%2?8:-8)}} transition={{type:"spring",stiffness:180}} className="grown-flower"><Flower type={i%3===1?"lily":"tulip"}/></motion.div>)}
              {flowerCount===0 && <div className="empty-garden">your garden is waiting to bloom…</div>}
            </div>
          </div>
          <div className="garden-footer"><span>{flowerCount} little {flowerCount===1?"bloom":"blooms"} planted</span><button className="soft-button" onClick={growFlower} disabled={flowerCount>=12}><Flower2 size={16}/>{flowerCount>=12?"Your garden is full":"Plant a flower"}</button></div>
        </div>
      </section>

      <section className="fragrance-section section-pad">
        <div className="section-kicker">03 — THE PERFUME ATELIER</div>
        <div className="section-heading"><h2>Three little bottles.<br/><em>Three lovely moods.</em></h2><p>A pretend fragrance collection, designed like a tiny luxury boutique. Choose a bottle to discover its notes.</p></div>
        <div className="perfume-grid">
          <Perfume name="DAYDREAM" tint="blue-bottle" cap="#d6c49f" onClick={()=>setPerfumeNote(notes.DAYDREAM)}/>
          <Perfume name="PETAL POETRY" tint="pink-bottle" cap="#c9b4a0" onClick={()=>setPerfumeNote(notes["PETAL POETRY"])}/>
          <Perfume name="CLOUD NINE" tint="clear-bottle" cap="#c8cbd0" onClick={()=>setPerfumeNote(notes["CLOUD NINE"])}/>
        </div>
        <AnimatePresence mode="wait">{perfumeNote && <motion.div key={perfumeNote} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="scent-note"><Sparkles size={16}/>{perfumeNote}<button onClick={()=>setPerfumeNote("")} aria-label="Close fragrance note">×</button></motion.div>}</AnimatePresence>
      </section>

      <section className="play-section section-pad">
        <div className="section-kicker">04 — LITTLE INTERACTIVE TREASURES</div>
        <div className="section-heading"><h2>A few tiny things<br/><em>to make you smile.</em></h2></div>
        <div className="treasure-grid">
          <motion.div whileHover={{y:-5}} className="treasure-card compliment-card">
            <div className="card-icon"><Stars/></div><span className="mini-label">A RANDOM LITTLE REMINDER</span><h3>You are a lovely thing.</h3>
            <p>{compliment || "A small reminder, whenever you need one."}</p>
            <button className="text-button" onClick={nextCompliment}>Give me a compliment <span>↗</span></button>
          </motion.div>
          <motion.div whileHover={{y:-5}} className="treasure-card gift-card">
            <div className="card-icon"><Gift/></div><span className="mini-label">A MYSTERY GIFT</span><h3>Something is waiting…</h3>
            <p>{giftOpen ? "May this year bring you unexpected joy, kind people, new adventures and a thousand reasons to feel proud of yourself. Happy 20th, Aarohi! ♡" : "There’s a little wish tucked inside. Ready to unwrap it?"}</p>
            <button className="text-button" onClick={()=>setGiftOpen(!giftOpen)}>{giftOpen?"Wrap it again":"Unwrap your gift"} <span>↗</span></button>
          </motion.div>
          <motion.div whileHover={{y:-5}} className="treasure-card heart-card">
            <div className="card-icon"><Heart/></div><span className="mini-label">SEND A LITTLE LOVE</span><h3>A heart for you.</h3>
            <p>Every tap sends one more little heart into the universe.</p>
            <button className="heart-button" onClick={()=>setHearts(hearts+1)}><Heart size={17} fill="currentColor"/> {hearts} little {hearts===1?"heart":"hearts"}</button>
          </motion.div>
        </div>
      </section>

      <section className="letter-section section-pad">
        <div className="letter-decoration"><Flower type="lily"/><Flower type="tulip"/></div>
        <div className="letter-paper">
          <div className="section-kicker">05 — OPEN WHENEVER YOU LIKE</div>
          <Mail className="letter-icon"/>
          <h2>A little letter<br/><em>for your new chapter.</em></h2>
          <p>Some words are better kept in a letter. This one is just for you.</p>
          <button className="primary-link" onClick={()=>setLetterOpen(!letterOpen)}>{letterOpen?"Close the letter":"Open your letter"} <span>♡</span></button>
          <AnimatePresence>{letterOpen && <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="letter-content"><p>Dear Aarohi,</p><p>Happy 20th birthday! I hope this chapter feels like your favourite flowers in full bloom — bright, graceful and full of little surprises. May you always find reasons to laugh, places that feel like home, and people who celebrate you exactly as you are.</p><p>Keep dreaming, keep blooming, and never settle for anything less than the beautiful life you deserve.</p><p className="handwritten">With lots of love, always ♡</p></motion.div>}</AnimatePresence>
        </div>
      </section>

      <footer>
        <div className="footer-flower">✿</div>
        <p>made of sky blue wishes, tulips & lilies</p>
        <h2>Happy Birthday, Aarohi.</h2>
        <span>CHAPTER TWENTY · 18 DECEMBER</span>
      </footer>
    </main>
  );
}

export default App;
