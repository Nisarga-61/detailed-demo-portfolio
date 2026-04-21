import { Link } from 'react-router-dom';
import '../styles/pages.css';

export default function Home() {
  return (
    <main className="page-container">
      <section className="hero-section">
        <div className="hero-content fade-in">
          <h1 className="hero-title">Hi, I'm Nisarga</h1>
          <p className="hero-subtitle">
            AI & Data Science Engineer | 3rd Year Student
          </p>
          <p className="hero-description">
            Passionate about machine learning, data analysis, and building
            intelligent systems that solve real-world problems.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
