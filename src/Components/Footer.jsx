
import '../Stalyes/Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <a href="#home" className="footer-logo">
            <span className="footer-logo-icon">
              <span>CT</span>
            </span>

            <span>
              Citizen<span className="footer-red">Test</span>
            </span>
          </a>

          <p>
            Learn with confidence. Practice at your own pace.
            Your journey to U.S. citizenship starts here.
          </p>

        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#practice">Practice Questions</a>
          <a href="#study">Study Resources</a>
          <a href="#languages">Languages</a>
        </div>

        <div className="footer-column">
          <h3>Resources</h3>
          <a href="#how-it-works">How It Works</a>
          <a href="#exam">Mock Exams</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-column">
          <h3>Legal</h3>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Use</a>
          <a href="#disclaimer">Disclaimer</a>
        </div>

      </div>

      <div className="footer-disclaimer">
        <strong>Important notice:</strong> CitizenTest is an independent
        educational platform. It is not affiliated with, endorsed by,
        or operated by USCIS or any U.S. government agency.
        Always consult official USCIS resources for current
        citizenship test requirements.
      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} CitizenTest. All rights reserved .
        </p>

        <p>Learn · Practice · Succeed</p>

      </div>

    </footer>
  );
}

export default Footer;
