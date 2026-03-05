import { useEffect, useState } from "react";
import festivalLogo from "../images/PanAfrican Theatre Festival.jpeg";

const imageUrl = (filename) => new URL(`../images/${filename}`, import.meta.url).href;

const highlights = [
  {
    title: "Main Stage Performances",
    description:
      "Curated productions from Ghana, across Africa, and the diaspora.",
    image: imageUrl("ITC-183.jpg")
  },
  {
    title: "Workshops and Masterclasses",
    description:
      "Acting, directing, dramaturgy, digital performance, and monetisation.",
    image: imageUrl("ITC-147.jpg")
  },
  {
    title: "Panels and Conversations",
    description:
      "Policy, identity, sustainability, and the future of theatre in Africa.",
    image: imageUrl("ITC-122.jpg")
  }
];

const galleryPhotos = [
  imageUrl("ITC-1.jpg"),
  imageUrl("ITC-3.jpg"),
  imageUrl("ITC-7.jpg"),
  imageUrl("ITC-33.jpg"),
  imageUrl("ITC-35.jpg"),
  imageUrl("ITC-51.jpg"),
  imageUrl("ITC-60.jpg"),
  imageUrl("ITC-83.jpg")
];

const impactItems = [
  {
    code: "01",
    title: "Cross-border Collaborations",
    text: "Producers and artists build long-term touring and co-production networks."
  },
  {
    code: "02",
    title: "Skills and Archiving",
    text: "Knowledge transfer through workshops plus documentation for future generations."
  },
  {
    code: "03",
    title: "Creative Economy Growth",
    text: "New jobs, tourism demand, and stronger local production pipelines."
  }
];

const motifTiles = Array.from({ length: 14 }, (_, index) => index);

const heroSlides = [
  {
    src: imageUrl("ITC-204.jpg"),
    label: "Festival performance image one"
  },
  {
    src: imageUrl("ITC-170.jpg"),
    label: "Festival performance image two"
  },
  {
    src: imageUrl("ITC-154.jpg"),
    label: "Festival performance image three"
  },
  {
    src: imageUrl("ITC-83.jpg"),
    label: "Festival performance image four"
  }
];

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 4800);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div className="site-shell">
      <header className="hero">
        <div className="hero-slider" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.label}
              className={`hero-slide ${index === activeSlide ? "is-active" : ""}`}
              src={slide.src}
              alt=""
            />
          ))}
        </div>
        <div className="hero-gradient" />
        <img
          className="hero-logo-corner reveal"
          src={festivalLogo}
          alt="Pan-African Theatre Festival logo"
        />
        <div className="container hero-content">
          <p className="eyebrow reveal">Hosted in Ghana</p>
          <h1 className="reveal delay-1">Pan-African Theatre Festival</h1>
          <p className="tagline reveal delay-2">
            Stages Without Borders: Reimagining African Theatre
          </p>
          <div className="hero-actions reveal delay-3">
            <button className="btn btn-primary" type="button">
              Explore Festival
            </button>
            <button className="btn btn-ghost" type="button">
              Watch Trailer
            </button>
          </div>
        </div>
        <div className="hero-slider-dots" role="group" aria-label="Hero slide navigation">
          {heroSlides.map((slide, index) => (
            <button
              key={`dot-${slide.label}`}
              className={`hero-slider-dot ${index === activeSlide ? "is-active" : ""}`}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-pressed={index === activeSlide}
            />
          ))}
        </div>
        <div className="motif-band" aria-hidden="true">
          <div className="motif-row">
            {motifTiles.map((tile) => (
              <span
                key={`top-${tile}`}
                className={`motif ${tile % 3 === 0 ? "motif-gold" : "motif-light"}`}
              />
            ))}
          </div>
          <div className="motif-row motif-row-shift">
            {motifTiles.map((tile) => (
              <span
                key={`bottom-${tile}`}
                className={`motif ${tile % 3 === 1 ? "motif-gold" : "motif-light"}`}
              />
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="section about">
          <div className="container about-grid">
            <div>
              <p className="section-kicker">About</p>
              <h2>The Festival</h2>
              <p className="lead">
                PATF connects theatre makers from Africa and the diaspora through
                ritual, storytelling, resistance, and education.
              </p>
              <p>
                The platform grows collaboration, experimentation, and sustainable
                creative ecosystems while strengthening Africa&apos;s cultural and
                economic future.
              </p>
            </div>
            <div className="photo-grid">
              <img
                src={imageUrl("ITC-35.jpg")}
                alt="Audience at a theatre performance"
              />
              <img
                src={imageUrl("ITC-51.jpg")}
                alt="Stage lighting during a production"
              />
              <img
                src={imageUrl("ITC-60.jpg")}
                alt="Performance in motion under dramatic lights"
              />
              <img
                src={imageUrl("ITC-33.jpg")}
                alt="Crowd at a creative event"
              />
            </div>
          </div>
        </section>

        <section className="section programme">
          <div className="container">
            <p className="section-kicker">Programme</p>
            <h2>Festival Highlights</h2>
            <div className="card-grid">
              {highlights.map((item) => (
                <article className="info-card" key={item.title}>
                  <img src={item.image} alt={item.title} />
                  <div className="info-card-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section trailer">
          <div className="container trailer-inner">
            <div>
              <p className="section-kicker">Experience</p>
              <h2>Watch the Festival Spirit</h2>
              <p>
                A quick look into the energy, movement, and stories that shape
                PATF&apos;s stage language.
              </p>
            </div>
            <div className="video-frame">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Pan-African Theatre Festival trailer"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="section gallery">
          <div className="container">
            <p className="section-kicker">Gallery</p>
            <h2>Moments from the Stage</h2>
            <div className="gallery-grid">
              {galleryPhotos.map((id) => (
                <img
                  key={id}
                  src={id}
                  alt="Festival memory"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section impact">
          <div className="container">
            <p className="section-kicker">Impact</p>
            <h2>Expected Outcomes</h2>
            <div className="impact-grid">
              {impactItems.map((item) => (
                <article className="impact-card" key={item.code}>
                  <span className="impact-code">{item.code}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-row">
          <p>
            &copy; {new Date().getFullYear()} Pan-African Theatre Festival. Hosted
            in Ghana.
          </p>
          <a
            href="mailto:panafricantheatrefestival@gmail.com"
            className="footer-link"
          >
            Official Email: panafricantheatrefestival@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}
