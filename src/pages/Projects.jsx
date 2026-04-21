import '../styles/pages.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'AI Chatbot System',
      description: 'NLP-based conversational AI chatbot using transformers and neural networks',
      techStack: ['Python', 'NLP', 'TensorFlow', 'NLTK'],
    },
    {
      id: 2,
      title: 'Stock Price Predictor',
      description: 'Machine learning model predicting stock market trends using LSTM networks',
      techStack: ['Python', 'Machine Learning', 'TensorFlow', 'Pandas'],
    },
    {
      id: 3,
      title: 'Face Recognition System',
      description: 'Deep learning-based face recognition using OpenCV and CNN architecture',
      techStack: ['Python', 'OpenCV', 'Deep Learning', 'NumPy'],
    },
    {
      id: 4,
      title: 'Movie Recommendation System',
      description: 'Collaborative filtering algorithm to recommend movies based on user preferences',
      techStack: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
    },
    {
      id: 5,
      title: 'Sentiment Analysis',
      description: 'Advanced NLP model for analyzing sentiment in social media text data',
      techStack: ['Python', 'NLP', 'Machine Learning', 'scikit-learn'],
    },
    {
      id: 6,
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for analyzing and visualizing complex datasets',
      techStack: ['Python', 'Matplotlib', 'Pandas', 'SQL'],
    },
  ];

  return (
    <main className="page-container">
      <section className="projects-section">
        <h1>My Projects</h1>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card fade-in">
              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-stack">
                  {project.techStack.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button className="project-btn">View Project</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
