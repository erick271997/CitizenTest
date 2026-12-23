
import { Link } from 'react-router-dom';
import '../Stalyes/About.css';

function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-container">
          <span className="about-eyebrow">
            ABOUT CITIZENTEST
          </span>

          <h1>
            Your journey to citizenship
            <span> starts with knowledge.</span>
          </h1>

          <p>
            We believe everyone deserves the opportunity to
            prepare, learn and move forward with confidence
            on their journey to U.S. citizenship.
          </p>

          <div className="about-hero-buttons">
            <Link to="/practice" className="about-btn-primary">
              Start Practicing
            </Link>

            <Link to="/study" className="about-btn-secondary">
              Explore Study Resources
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro">
        <div className="about-container about-intro-grid">

          <div className="about-intro-content">
            <span className="about-label">WHO WE ARE</span>

            <h2>
              Making citizenship preparation
              <span> easier for everyone.</span>
            </h2>

            <p>
              CitizenTest is an independent educational platform
              designed to help people prepare for the United States
              citizenship civics test.
            </p>

            <p>
              Through practice questions, study resources and
              simulated exams, we make learning more accessible,
              organized and convenient.
            </p>

            <p>
              Whether you are just beginning your journey or
              reviewing what you already know, CitizenTest is
              here to support your learning process.
            </p>
          </div>

          <div className="about-intro-card">
            <div className="about-card-icon">📚</div>

            <h3>Learn at your own pace</h3>

            <p>
              Study when you want, practice as often as you need
              and build your knowledge one step at a time.
            </p>

            <div className="about-card-decoration">
              CITIZENTEST
            </div>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-label">OUR PURPOSE</span>
            <h2>What drives us</h2>
            <p>
              Education, accessibility and opportunity are at
              the heart of everything we do.
            </p>
          </div>

          <div className="about-purpose-grid">

            <article className="about-purpose-card">
              <div className="about-purpose-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide accessible and practical educational
                resources that help individuals prepare for the
                U.S. citizenship civics test with greater
                confidence.
              </p>
            </article>

            <article className="about-purpose-card">
              <div className="about-purpose-icon">🌎</div>
              <h3>Our Vision</h3>
              <p>
                To become a trusted learning platform where
                people from different countries, languages and
                backgrounds can access citizenship preparation
                resources.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-container">

          <div className="about-section-heading">
            <span className="about-label">OUR VALUES</span>
            <h2>Learning without barriers</h2>
            <p>
              We want to make the learning experience simple,
              useful and welcoming.
            </p>
          </div>

          <div className="about-values-grid">

            <article className="about-value-card">
              <span className="about-value-icon">🌍</span>
              <h3>Inclusivity</h3>
              <p>
                Learning resources designed with people from
                different cultures and backgrounds in mind.
              </p>
            </article>

            <article className="about-value-card">
              <span className="about-value-icon">🎓</span>
              <h3>Education</h3>
              <p>
                We believe knowledge is an important part
                of preparing for new opportunities.
              </p>
            </article>

            <article className="about-value-card">
              <span className="about-value-icon">🤝</span>
              <h3>Accessibility</h3>
              <p>
                We aim to make learning resources easy to
                access and simple to understand.
              </p>
            </article>

            <article className="about-value-card">
              <span className="about-value-icon">⭐</span>
              <h3>Continuous Learning</h3>
              <p>
                We encourage consistent practice,
                improvement and lifelong learning.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* FOR EVERYONE */}
      <section className="about-everyone">
        <div className="about-container about-everyone-content">

          <div>
            <span className="about-label">
              A GLOBAL LEARNING COMMUNITY
            </span>

            <h2>
              Different backgrounds.
              <span> One learning journey.</span>
            </h2>

            <p>
              People come to the United States from all over
              the world. CitizenTest aims to welcome learners
              regardless of their country of origin or native
              language.
            </p>

            <p>
              Our goal is to make citizenship preparation
              more accessible through educational content
              and multilingual learning experiences.
            </p>
          </div>

          <div className="about-world-card">
            <div className="about-world-icon">🌎</div>
            <h3>Everyone is welcome</h3>
            <p>
              Learn, practice and prepare at your own pace.
            </p>
            <div className="about-language-list">
              <span>English</span>
              <span>Español</span>
              <span>हिन्दी</span>
              <span>Français</span>
              <span>العربية</span>
              <span>Kreyòl</span>
            </div>
          </div>

        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="about-disclaimer">
        <div className="about-container">
          <span className="about-disclaimer-icon">ℹ️</span>

          <div>
            <h3>Important Information</h3>
            <p>
              CitizenTest is an independent educational platform.
              It is not affiliated with, endorsed by, or operated
              by U.S. Citizenship and Immigration Services (USCIS)
              or any U.S. government agency. Always consult official
              USCIS resources for current test requirements and
              immigration information.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-cta">
        <div className="about-container">
          <span>YOUR FUTURE STARTS WITH LEARNING</span>

          <h2>
            Take the next step toward your citizenship journey.
          </h2>

          <p>
            Start learning today. Practice with confidence
            and keep moving forward.
          </p>

          <Link to="/practice" className="about-btn-cta">
            Start Practicing Now →
          </Link>
        </div>
      </section>

    </main>
  );
}

export default About;
