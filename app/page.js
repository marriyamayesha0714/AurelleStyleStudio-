"use client";

import { useEffect, useState } from "react";

const copy = {
  en: {
    eyebrow: "THE ART OF EVERYDAY ELEGANCE",
    title: <>Style that feels <em>like you.</em></>,
    intro: "Thoughtful fashion, considered beauty, and little discoveries that make every day feel extraordinary.",
    explore: "Explore the journal",
    story: "Our point of view",
    collection: "THE EDIT",
    collectionTitle: "A more considered way to get dressed.",
    collectionIntro: "Inspiration for the pieces you wear, the rituals you keep, and the confidence you carry.",
    cards: [
      ["01 / STYLE NOTES", "The art of effortless dressing", "Build a wardrobe that feels personal, polished and wonderfully wearable.", "Discover styling"],
      ["02 / BEAUTY RITUALS", "Beauty, without the noise", "Simple routines, thoughtful techniques and products worth knowing.", "Explore beauty"],
      ["03 / THE HONEST EDIT", "Considered. Tried. Reviewed.", "A closer look at the details, ingredients and value behind the products.", "Read reviews"]
    ],
    featureLabel: "A NOTE FROM THE STUDIO",
    featureTitle: "Elegance is not about having more. It is about choosing with intention.",
    featureBody: "Aurelle Style Studio is a space for women who love beautiful details, useful advice and a little inspiration in the everyday. From timeless outfit ideas to honest beauty discoveries, everything begins with one thought: it should feel good to be yourself.",
    presenter: "MEET YOUR HOST",
    presenterTitle: "A conversation in style.",
    presenterBody: "I'm Marriyam Ayesha. Join me as we explore fashion, beauty and the small details that make personal style feel effortless.",
    watch: "Visit our YouTube channel",
    soon: "NEW STORIES, COMING SOON",
    newsletter: "A little inspiration, delivered occasionally.",
    newsletterText: "Our video journal is taking shape. Follow along as the studio grows.",
    follow: "Follow the journey",
    footer: "A thoughtful edit of fashion, beauty and everyday elegance.",
    nav: ["Home", "The Edit", "Our Story", "YouTube"]
  },
  hi: {
    eyebrow: "रोज़मर्रा की खूबसूरती की कला",
    title: <>ऐसा अंदाज़ जो <em>आपका हो।</em></>,
    intro: "सोचा-समझा फ़ैशन, खूबसूरती की सरल बातें और ऐसे छोटे ख़ास पल जो हर दिन को बेहतर बनाते हैं।",
    explore: "स्टाइल जर्नल देखें",
    story: "हमारी सोच",
    collection: "ख़ास चयन",
    collectionTitle: "तैयार होने का एक ख़ूबसूरत और सहज अंदाज़।",
    collectionIntro: "आपके कपड़ों, आपकी आदतों और आपके आत्मविश्वास के लिए प्रेरणा।",
    cards: [
      ["01 / स्टाइल नोट्स", "सहज स्टाइल की कला", "ऐसी अलमारी बनाएँ जो आपकी अपनी, सलीकेदार और आरामदायक हो।", "स्टाइल देखें"],
      ["02 / ब्यूटी रिचुअल्स", "बिना दिखावे की खूबसूरती", "सरल रूटीन, उपयोगी तरीके और जानने लायक उत्पाद।", "ब्यूटी देखें"],
      ["03 / ईमानदार समीक्षा", "परखा हुआ और साफ़-साफ़", "उत्पादों की गुणवत्ता, सामग्री और कीमत को करीब से समझें।", "रिव्यू पढ़ें"]
    ],
    featureLabel: "स्टूडियो की ओर से",
    featureTitle: "खूबसूरती ज़्यादा पाने में नहीं, सोच-समझकर चुनने में है।",
    featureBody: "Aurelle Style Studio उन महिलाओं के लिए एक जगह है जिन्हें खूबसूरत बारीकियाँ, काम की सलाह और रोज़मर्रा की प्रेरणा पसंद है।",
    presenter: "आपकी होस्ट से मिलिए",
    presenterTitle: "स्टाइल पर एक बातचीत।",
    presenterBody: "मैं Marriyam Ayesha हूँ। आइए, फ़ैशन, ब्यूटी और उन छोटी बातों को साथ explore करें जो आपके अंदाज़ को खास बनाती हैं।",
    watch: "हमारा YouTube चैनल देखें",
    soon: "नई कहानियाँ जल्द आ रही हैं",
    newsletter: "थोड़ी-सी प्रेरणा, कभी-कभी आपके लिए।",
    newsletterText: "हमारा वीडियो जर्नल तैयार हो रहा है। इस सफ़र का हिस्सा बनिए।",
    follow: "हमारे साथ जुड़ें",
    footer: "फ़ैशन, खूबसूरती और रोज़मर्रा के ख़ास अंदाज़ का एक सुंदर चयन।",
    nav: ["होम", "ख़ास चयन", "हमारी कहानी", "YouTube"]
  }
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [lang]);

  return (
    <main>
      <div className="announcement"><span>✳</span> A NEW PERSPECTIVE ON PERSONAL STYLE <span>✳</span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Aurelle Style Studio home">
          <span className="wordmark-main">AURELLE</span><span className="wordmark-sub">STYLE STUDIO</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {t.nav.map((item, i) => <a key={item} href={["#home", "#edit", "#story", "#youtube"][i]} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLang(lang === "en" ? "hi" : "en")} aria-label="Change language">{lang === "en" ? "हिन्दी" : "EN"} <span>⌄</span></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? "×" : "☰"}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-links"><a className="button button-dark" href="#edit">{t.explore} <Arrow /></a><a className="text-link" href="#story">{t.story} <Arrow /></a></div>
          <div className="hero-note"><span>EST. WITH INTENTION</span><span>—</span><span>STYLE • BEAUTY • YOU</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract editorial fashion illustration">
          <div className="art-sun" /><div className="art-frame"><div className="art-arch" /><div className="art-figure"><div className="figure-head" /><div className="figure-neck" /><div className="figure-body" /><div className="figure-scarf" /></div><div className="art-shadow" /></div>
          <span className="art-caption">THE BEAUTY OF BEING YOU</span><span className="art-index">01 / 04</span>
        </div>
        <div className="vertical-note">AURELLE — A STUDY IN ELEGANCE</div>
      </section>

      <section className="marquee" aria-label="Brand values"><div className="marquee-track">{Array.from({length: 4}).map((_, i) => <span key={i}>PERSONAL STYLE <b>✳</b> THOUGHTFUL BEAUTY <b>✳</b> EVERYDAY ELEGANCE <b>✳</b></span>)}</div></section>

      <section className="edit-section section-pad" id="edit">
        <div className="section-heading" data-reveal><div><p className="eyebrow">01 — {t.collection}</p><h2>{t.collectionTitle}</h2></div><p>{t.collectionIntro}</p></div>
        <div className="editorial-grid">
          {t.cards.map((card, i) => <article className="editorial-card" data-reveal key={card[0]}><div className={"card-art card-art-" + i}><span className="card-number">0{i+1}</span><div className="card-orbit" /><div className="card-shape" /><span className="card-art-word">{["FORM","GLOW","TRUTH"][i]}</span></div><div className="card-meta">{card[0]}</div><h3>{card[1]}</h3><p>{card[2]}</p><a className="text-link" href="#youtube">{card[3]} <Arrow /></a></article>)}
        </div>
      </section>

      <section className="quote-section" id="story">
        <div className="quote-mark">“</div><div className="quote-content" data-reveal><p className="eyebrow">{t.featureLabel}</p><h2>{t.featureTitle}</h2><p>{t.featureBody}</p><span className="signature">Aurelle Style Studio</span></div><div className="quote-stamp">A<br/>S<br/>S</div>
      </section>

      <section className="host-section section-pad">
        <div className="host-art" data-reveal><div className="host-halo" /><div className="host-portrait"><div className="host-hijab" /><div className="host-face"><div className="host-eye left" /><div className="host-eye right" /><div className="host-nose" /><div className="host-lips" /></div><div className="host-shoulders" /></div><span className="host-caption">THE VOICE BEHIND THE EDIT</span></div>
        <div className="host-copy" data-reveal><p className="eyebrow">02 — {t.presenter}</p><h2>{t.presenterTitle}</h2><p>{t.presenterBody}</p><a className="button button-outline" href="#youtube">{t.watch} <Arrow /></a><span className="host-name">MARRIYAM AYESHA <i>—</i> FOUNDER & HOST</span></div>
      </section>

      <section className="youtube-section" id="youtube"><div className="youtube-inner" data-reveal><p className="eyebrow">{t.soon}</p><h2>{t.newsletter}</h2><p>{t.newsletterText}</p><a className="button button-light" href="https://www.youtube.com/" target="_blank" rel="noreferrer">{t.follow} <Arrow /></a><span className="youtube-flower">✳</span></div></section>

      <footer className="footer"><a className="wordmark footer-mark" href="#home"><span className="wordmark-main">AURELLE</span><span className="wordmark-sub">STYLE STUDIO</span></a><p>{t.footer}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} AURELLE STYLE STUDIO</span><a href="#home">BACK TO TOP ↑</a><span>MADE WITH INTENTION</span></div></footer>
    </main>
  );
}
