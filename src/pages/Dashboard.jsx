import ScoreCard from "../components/ScoreCard";
import ProgressBar from "../components/ProgressBar";

function Dashboard() {
  const stats = [
    { emoji: "🎮", label: "Games Played", value: "12", color: "blue" },
    { emoji: "⭐", label: "Best Score", value: "9/10", color: "yellow" },
    { emoji: "🏅", label: "Badges Earned", value: "5", color: "pink" },
    { emoji: "🔥", label: "Day Streak", value: "7", color: "orange" },
  ];

  const progress = [
    { label: "ABC Alphabet", percent: 80, color: "pink", emoji: "🔤" },
    { label: "Numbers", percent: 65, color: "blue", emoji: "🔢" },
    { label: "Colors", percent: 90, color: "yellow", emoji: "🎨" },
    { label: "Shapes", percent: 50, color: "purple", emoji: "🔷" },
    { label: "Animals", percent: 75, color: "green", emoji: "🐘" },
  ];

  const badges = [
    { emoji: "🏆", label: "Quiz Master" },
    { emoji: "⭐", label: "Star Learner" },
    { emoji: "🔥", label: "7-Day Streak" },
    { emoji: "🎓", label: "ABC Expert" },
    { emoji: "🌈", label: "Color Wizard" },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">My Dashboard 🏆</h1>
        <p className="page-subtitle">Look how much you've learned! Keep it up! 💪</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <ScoreCard key={i} {...stat} />
        ))}
      </div>

      <div className="dashboard-bottom">
        {/* Progress Section */}
        <div className="progress-section">
          <h2 className="section-heading">Learning Progress 📊</h2>
          <div className="progress-list">
            {progress.map((item, i) => (
              <ProgressBar key={i} {...item} />
            ))}
          </div>
        </div>

        {/* Badges Section */}
        <div className="badges-section">
          <h2 className="section-heading">My Badges 🎖️</h2>
          <div className="badges-grid">
            {badges.map((badge, i) => (
              <div key={i} className="badge-item">
                <div className="badge-item__emoji">{badge.emoji}</div>
                <div className="badge-item__label">{badge.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
