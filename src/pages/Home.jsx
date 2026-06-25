import { Link } from "react-router-dom";

function Home() {
  const features = [
    { emoji: "🎮", title: "Fun Games", desc: "Play and learn at the same time!", color: "pink", link: "/games" },
    { emoji: "📚", title: "Learning Zone", desc: "ABC, Numbers, Colors & more!", color: "blue", link: "/learn" },
    { emoji: "❓", title: "Quiz Time", desc: "Test your knowledge & earn stars!", color: "yellow", link: "/play-quiz" },
    { emoji: "🏆", title: "My Progress", desc: "See your scores & badges!", color: "purple", link: "/dashboard" },
  ];

  const floatingEmojis = ["🌟", "🎈", "🦋", "🌈", "⭐", "🎊", "🦄", "🍭"];

  return (
    <div className="home">
      {/* Floating background emojis */}
      <div className="floating-bg" aria-hidden="true">
        {floatingEmojis.map((em, i) => (
          <span key={i} className={`float-emoji float-emoji--${i + 1}`}>{em}</span>
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero__content">
          <div className="hero__badge">✨ Fun Learning for Kids!</div>
          <h1 className="hero__title">
            Learn, Play &<br />
            <span className="hero__title--highlight">Grow! 🌱</span>
          </h1>
          <p className="hero__desc">
            FunKid helps children learn letters, numbers, colors, shapes and animals
            through colorful lessons and exciting games! 🎉
          </p>
          <div className="hero__buttons">
            <Link to="/learn">
              <button className="btn btn--primary btn--lg">📚 Start Learning</button>
            </Link>
            <Link to="/games">
              <button className="btn btn--secondary btn--lg">🎮 Play Games</button>
            </Link>
          </div>
        </div>

        <div className="hero__mascot">
          <div className="mascot-card">
            <div className="mascot-face">🦁</div>
            <div className="mascot-speech">
              <p>Hi there! I'm Leo! Ready to learn today? 🎓</p>
            </div>
            <div className="mascot-stars">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="home__features">
        <h2 className="section-title">What can you do? 🤔</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <Link to={f.link} key={i} className={`feature-card feature-card--${f.color}`}>
              <div className="feature-card__emoji">{f.emoji}</div>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
              <span className="feature-card__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Fun facts strip */}
      <section className="home__funfacts">
        <div className="funfact-strip">
          {["🔤 Learn ABC", "🔢 Count Numbers", "🎨 Know Colors", "🔷 Find Shapes", "🐘 Meet Animals", "🏆 Win Badges"].map((item, i) => (
            <span key={i} className="funfact-item">{item}</span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
