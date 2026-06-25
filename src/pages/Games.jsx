import GameCard from "../components/GameCard";

function Games() {
  const games = [
    {
      emoji: "❓",
      title: "Play Quiz",
      description: "Answer fun questions and collect shiny stars!",
      link: "/play-quiz",
      color: "yellow",
      comingSoon: false,
    },
    {
      emoji: "🐾",
      title: "Animal Guessing",
      description: "Can you guess the animal from the clues?",
      link: "/games/animal-guessing",
      color: "green",
      comingSoon: false,
    },
    {
      emoji: "🔢",
      title: "Number Game",
      description: "Count, add, and subtract with fun numbers!",
      link: "/games/number-game",
      color: "blue",
      comingSoon: false,
    },
    {
      emoji: "🎨",
      title: "Color Game",
      description: "Match colors and paint a rainbow!",
      link: "/games/color-game",
      color: "pink",
      comingSoon: false,
    },
    {
      emoji: "🧠",
      title: "Memory Cards",
      description: "Flip cards and find the matching pairs!",
      link: "/games/memory-cards",
      color: "purple",
      comingSoon: false,
    },
    {
      emoji: "🔡",
      title: "Word Match",
      description: "Match words to pictures and learn new words!",
      link: "/games/word-match",
      color: "orange",
      comingSoon: false,
    },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Games Zone 🎮</h1>
        <p className="page-subtitle">Pick a game and start playing! Choose any game and start learning with fun! 🚀</p>
      </div>

      <div className="games-grid">
        {games.map((game, i) => (
          <GameCard key={i} {...game} />
        ))}
      </div>
    </div>
  );
}

export default Games;
