import festivalLogo from "../images/PanAfrican Theatre Festival.jpeg";

const highlights = [
  {
    title: "Main Stage Performances",
    description:
      "Curated productions from Ghana, across Africa, and the diaspora.",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Workshops and Masterclasses",
    description:
      "Acting, directing, dramaturgy, digital performance, and monetisation.",
    image:
      "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Panels and Conversations",
    description:
      "Policy, identity, sustainability, and the future of theatre in Africa.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  }
];

const galleryPhotos = [
  "photo-1511671782779-c97d3d27a1d4",
  "photo-1470229722913-7c0e2dbbafd3",
  "photo-1497032205916-ac775f0649ae",
  "photo-1506157786151-b8491531f063",
  "photo-1503095396549-807759245b35",
  "photo-1500530855697-b586d89ba3ee",
  "photo-1524985069026-dd778a71c7b4",
  "photo-1500534314209-a25ddb2bd429"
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

export default function App() {
  return (
    <div className="site-shell">
      <header className="hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="hero-video"
          poster="https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1600&q=80"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-empty-theater-stage-1576/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-overlay" />
        <img
          className="hero-logo reveal"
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
                src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80"
                alt="Audience at a theatre performance"
              />
              <img
                src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80"
                alt="Stage lighting during a production"
              />
              <img
                src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80"
                alt="Performance in motion under dramatic lights"
              />
              <img
                src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80"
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
                  src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`}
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
