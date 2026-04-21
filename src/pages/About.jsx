import '../styles/pages.css';

export default function About() {
  const skills = [
    'Python',
    'Machine Learning',
    'Deep Learning',
    'Data Analysis',
    'SQL',
    'TensorFlow',
    'Pandas',
    'NumPy',
  ];

  return (
    <main className="page-container">
      <section className="about-section">
        <div className="profile-container fade-in">
          <div className="profile-image-wrapper">
            <div className="profile-image">
              <span>👤</span>
            </div>
          </div>
          <div className="profile-info">
            <h1>About Me</h1>
            <p className="bio">
              I am a third-year AI & Data Science engineering student with a
              strong interest in machine learning, deep learning, and
              data-driven problem solving. I'm passionate about transforming
              raw data into actionable insights and building intelligent
              systems that make a real impact.
            </p>
          </div>
        </div>

        <section className="skills-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section">
          <h2>Education</h2>
          <div className="education-card">
            <h3>B.E in AI & Data Science</h3>
            <p className="year">2023 – 2027</p>
            <p className="status">3rd Year Student</p>
          </div>
        </section>
      </section>
    </main>
  );
}
