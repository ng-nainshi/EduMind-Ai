
import './LandingPage.css';

function LandingPage({ onLogin }) {
  return (
    <div className="landing-page">

      {/* NAVBAR */}
      <nav className="landing-nav">
        <a href="#home" className="landing-logo">
          <span className="logo-icon">✦</span>
          <span>EduMind <b>AI</b></span>
        </a>

        <div className="landing-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <button className="nav-login" onClick={onLogin}>
          Login <span>→</span>
        </button>
      </nav>

      {/* HERO */}
      <section className="landing-hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            ✨ YOUR SMART LEARNING COMPANION
          </span>

          <h1>
            Learn Smarter.
            <br />
            <span>Achieve More.</span>
          </h1>

          <p>
            Transform your study materials into smart notes, get instant
            answers, generate quizzes and make learning easier with EduMind AI.
          </p>

          <div className="hero-buttons">
            <button onClick={onLogin}>
              Get Started Free <span>→</span>
            </button>
            <a href="#features">Explore Features</a>
          </div>

          <div className="hero-points">
            <span>✓ AI-Powered Learning</span>
            <span>✓ Smart PDF Analysis</span>
            <span>✓ Free to Use</span>
          </div>
        </div>

        {/* ORIGINAL ROBOT ILLUSTRATION */}
        <div className="hero-visual">
          <div className="visual-circle">
            <div className="visual-book">📚</div>
            <div className="visual-robot">🤖</div>
            <div className="visual-cap">🎓</div>
            <div className="visual-note">📝</div>

            <div className="visual-text">
              <strong>Study smarter</strong>
              <span>Grow every day ✨</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="landing-features" id="features">
        <div className="section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Everything You Need to Learn Better</h2>
          <p>Powerful learning tools, all in one place.</p>
        </div>

        <div className="landing-feature-grid">
          <div className="landing-feature-card">
            <span>📄</span>
            <h3>AI PDF Summary</h3>
            <p>Convert lengthy study documents into easy-to-understand notes.</p>
          </div>

          <div className="landing-feature-card">
            <span>🤖</span>
            <h3>Ask AI</h3>
            <p>Ask questions and get helpful answers from your local AI.</p>
          </div>

          <div className="landing-feature-card">
            <span>📝</span>
            <h3>Smart Quiz</h3>
            <p>Test your knowledge with subject-wise practice quizzes.</p>
          </div>

          <div className="landing-feature-card">
            <span>📊</span>
            <h3>Track Progress</h3>
            <p>Manage your documents, quiz history and study activities.</p>
          </div>
        </div>
      </section>


      {/* ABOUT */}
      <section className="landing-about" id="about">
        <div className="about-illustration">
          <span>💡📚🎓</span>
        </div>

        <div className="about-content">
          <span>ABOUT EDUMIND AI</span>
          <h2>Making Education Smarter and Simpler</h2>

          <p>
            EduMind AI is an AI-powered intelligent learning platform
            designed to help students study efficiently. It combines
            document analysis, AI assistance, quiz practice and progress
            tracking in one convenient platform.
          </p>

          <p>
            Our goal is to make learning more organized, interactive
            and accessible for every student.
          </p>

          <button onClick={onLogin}>Start Learning →</button>
        </div>
      </section>

      {/* HOW EDUMIND AI WORKS */}
      <section className="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Explore EduMind AI Features</h2>
          <p>Simple steps to make your learning smarter.</p>
        </div>

        <div className="working-cards">
          <div className="working-card">
            <div>📄</div>
            <h3>Upload PDF</h3>
            <p>Upload your study material in PDF format.</p>
          </div>

          <div className="working-card">
            <div>🔍</div>
            <h3>AI Analysis</h3>
            <p>Extract and analyze important information from documents.</p>
          </div>

          <div className="working-card">
            <div>📝</div>
            <h3>AI Summary</h3>
            <p>Generate easy-to-understand summaries of your documents.</p>
          </div>

          <div className="working-card">
            <div>💬</div>
            <h3>Ask AI</h3>
            <p>Ask questions and get answers related to your study material.</p>
          </div>

          <div className="working-card">
            <div>🧠</div>
            <h3>Generate Quiz</h3>
            <p>Practice questions and test your knowledge.</p>
          </div>

          <div className="working-card">
            <div>📊</div>
            <h3>Track Progress</h3>
            <p>Keep track of your learning activities and quiz performance.</p>
          </div>
        </div>
      </section>

      {/* PROJECT TEAM */}
      <section className="project-team">
        <div className="section-heading">
          <span>OUR TEAM</span>
          <h2>Meet Our Project Team</h2>
          <p>Team members behind the EduMind AI project.</p>
        </div>

        <div className="team-cards">
          <div className="team-card">
            <div className="team-avatar">👩🏻‍🎓</div>
            <h3>Nainshi Gautam</h3>
            <p>Project Team Member</p>
          </div>

          <div className="team-card">
            <div className="team-avatar">👩🏻‍🎓</div>
            <h3>Muskan Dongre</h3>
            <p>Project Team Member</p>
          </div>

          <div className="team-card">
            <div className="team-avatar">👩🏻‍🎓</div>
            <h3>Himanee Lilhare</h3>
            <p>Project Team Member</p>
          </div>
        </div>
      </section>

      {/* DEVELOPER CREDIT */}
      <section className="developer-section">
        <div className="developer-card">
          <div className="developer-avatar">💻</div>
          <span>DEVELOPMENT & IMPLEMENTATION</span>
          <h2>Developed By</h2>
          <h3>Nainshi Gautam</h3>
          <p>
            Responsible for the development and implementation
            of the EduMind AI application.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="landing-logo">
          <span className="logo-icon">✦</span>
          <span>EduMind <b>AI</b></span>
        </div>

        <p>Learn Smarter, Achieve More.</p>
        <div className="footer-line" />

        <small>
          © 2026 EduMind AI. All rights reserved. Made with 💜 for students.
        </small>
      </footer>

    </div>
  );
}

export default LandingPage;
