import LearningCard from "../components/LearningCard";

function Learn() {
  const topics = [
    {
      emoji: "🔤",
      title: "ABC Alphabet",
      description: "Learn all 26 letters of the alphabet with fun examples!",
      color: "pink",
      items: ["A 🍎", "B 🐝", "C 🐱", "D 🐶", "E 🐘", "..."],
    },
    {
      emoji: "🔢",
      title: "Numbers 1-20",
      description: "Count from 1 to 20 with colorful pictures!",
      color: "blue",
      items: ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "..."],
    },
    {
      emoji: "🎨",
      title: "Colors",
      description: "Discover all the beautiful colors of the rainbow!",
      color: "yellow",
      items: ["🔴 Red", "🟡 Yellow", "🔵 Blue", "🟢 Green", "🟠 Orange"],
    },
    {
      emoji: "🔷",
      title: "Shapes",
      description: "Circle, square, triangle — learn all the shapes!",
      color: "purple",
      items: ["🔵 Circle", "🟥 Square", "🔺 Triangle", "🔷 Diamond"],
    },
    {
      emoji: "🐘",
      title: "Animals",
      description: "Meet amazing animals from around the world!",
      color: "green",
      items: ["🐶 Dog", "🐱 Cat", "🐘 Elephant", "🦁 Lion", "🐸 Frog"],
    },
    {
      emoji: "🌈",
      title: "Fun Facts",
      description: "Discover cool and amazing facts about our world!",
      color: "orange",
      items: ["🌍 Earth", "🌙 Moon", "☀️ Sun", "⭐ Stars"],
    },
  ];

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Learning Zone 📚</h1>
        <p className="page-subtitle">Choose a topic and start exploring! Learning is fun! 🌟</p>
      </div>

      <div className="learn-grid">
        {topics.map((topic, i) => (
          <LearningCard key={i} {...topic} />
        ))}
      </div>
    </div>
  );
}

export default Learn;
