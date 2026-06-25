function Learning() {
  return (
    <div className="page">
      <h1>Learning Zone 📚</h1>
      <p>Choose something fun to learn today.</p>

      <div className="lesson-grid">
        <div className="lesson-card">
          <h2>🔤</h2>
          <h3>Alphabet</h3>
          <p>Learn A, B, C with fun examples.</p>
        </div>

        <div className="lesson-card">
          <h2>🔢</h2>
          <h3>Numbers</h3>
          <p>Learn counting from 1 to 10.</p>
        </div>

        <div className="lesson-card">
          <h2>🎨</h2>
          <h3>Colors</h3>
          <p>Learn red, blue, green, yellow, and more.</p>
        </div>

        <div className="lesson-card">
          <h2>🐶</h2>
          <h3>Animals</h3>
          <p>Learn animal names and sounds.</p>
        </div>
      </div>
    </div>
  );
}

export default Learning;