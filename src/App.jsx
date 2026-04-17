import "./App.css";

export default function App() {
  return (
    <div className="site">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">
            <div className="logo">CV</div>
            <div>
              <div className="brand-name">Central Valley IT Group</div>
              <div className="brand-tagline">Managed IT Services for Small Business</div>
            </div>
          </div>

          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">IT support for small businesses in the Central Valley</div>
              <h1>Reliable IT support that keeps your business running.</h1>
              <p className="lead">
                Central Valley IT Group provides responsive, practical technology
                support for small businesses, nonprofits, churches, and growing
                organizations.
              </p>

              <div className="hero-actions">
                <a
                  className="button button-primary"
                  href="#assessment"
                >
                  Free IT Assessment
                </a>
                <a
                  className="button button-secondary"
                  href="#services"
                >
                  View Services
                </a>
              </div>
            </div>

            <div className="card dark-card">
              <div className="card-label">Core Expertise</div>
              <ul className="feature-list">
                <li>Google Workspace &amp; Microsoft 365</li>
                <li>Network &amp; Wi-Fi troubleshooting</li>
                <li>Device support (PC, Mac, mobile)</li>
                <li>Security &amp; MFA</li>
                <li>Helpdesk support</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="assessment" className="section section-light">
          <div className="container narrow">
            <h2>Free IT Assessment</h2>
            <p className="section-intro">
              Tell us a little about your business and current IT setup, and
              we’ll reach out with recommendations.
            </p>

            <div className="form-wrap">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSc2db3Gv5zG4UQVKZWhRNrxL_jfTUoG-cW61RfOOY_iMLkagA/viewform?embedded=true"
                width="100%"
                height="1400"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
                title="Free IT Assessment Form"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <h2>Services</h2>
            <p className="section-intro">
              Straightforward IT services designed to keep your business running
              smoothly and securely.
            </p>

            <div className="grid-three">
              <div className="card">
                <h3>Managed IT Support</h3>
                <p>Ongoing support for day-to-day issues, troubleshooting, and proactive maintenance.</p>
              </div>
              <div className="card">
                <h3>Cloud Administration</h3>
                <p>Google Workspace and Microsoft 365 setup, support, and management.</p>
              </div>
              <div className="card">
                <h3>Network Support</h3>
                <p>Switches, firewalls, Wi-Fi, and connectivity troubleshooting.</p>
              </div>
              <div className="card">
                <h3>Device Support</h3>
                <p>Support for desktops, laptops, mobile devices, and shared systems.</p>
              </div>
              <div className="card">
                <h3>Security</h3>
                <p>MFA setup, account protection, and security best practices.</p>
              </div>
              <div className="card">
                <h3>Projects</h3>
                <p>Upgrades, migrations, and IT improvement projects.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section section-light">
          <div className="container about-grid">
            <div>
              <h2>About</h2>
              <p>
                Central Valley IT Group is led by Steve Taylor, an experienced IT
                professional with over 15 years supporting technology environments.
                The focus is simple: provide reliable, responsive IT support that
                businesses can depend on.
              </p>
              <p>
                From Google Workspace and Microsoft 365 to networks, devices, and
                security, we handle the technical side so you can focus on running
                your business.
              </p>
            </div>

            <div className="stats-grid">
              <div className="stat">
                <strong>15+ Years</strong>
                <span>IT and operations experience</span>
              </div>
              <div className="stat">
                <strong>Local</strong>
                <span>Central Valley based support</span>
              </div>
              <div className="stat">
                <strong>Cloud</strong>
                <span>Google &amp; Microsoft expertise</span>
              </div>
              <div className="stat">
                <strong>Network</strong>
                <span>Infrastructure &amp; troubleshooting</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="contact-box">
              <div>
                <h2>Get in touch</h2>
                <p>
                  Have questions or need IT support? Reach out and we’ll schedule
                  a quick conversation to see how we can help.
                </p>
              </div>

              <div className="contact-items">
                <div className="contact-item">
                  <span>Email</span>
                  <strong>
  <a href="mailto:info@centralvalleyitgroup.com">
    info@centralvalleyitgroup.com
  </a>
</strong>
                </div>
                <div className="contact-item">
                  <span>Support</span>
                  <strong>
  <a href="mailto:support@centralvalleyitgroup.com">
    support@centralvalleyitgroup.com
  </a>
</strong>
                </div>
                <a className="button contact-button" href="mailto:info@centralvalleyitgroup.com">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>© 2026 Central Valley IT Group</div>
          <div>Managed IT Services for Small Business</div>
        </div>
      </footer>
    </div>
  );
}