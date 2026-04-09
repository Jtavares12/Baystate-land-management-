export default function App() {
  const services = [
    {
      title: 'Forestry Mulching',
      text: 'Clear thick brush, saplings, and overgrowth without the mess of traditional clearing.',
    },
    {
      title: 'Brush Clearing',
      text: 'Open up neglected areas and make your property easier to use and maintain.',
    },
    {
      title: 'Trail Cutting',
      text: 'Cut clean access trails for recreation, hunting land, and property management.',
    },
    {
      title: 'Lot Clearing',
      text: 'Prepare small lots and overgrown spaces for cleanup, access, or future work.',
    },
    {
      title: 'Small Tree & Sapling Removal',
      text: 'Remove smaller growth that is crowding trails, edges, and open areas.',
    },
    {
      title: 'Driveway & Access Clearing',
      text: 'Improve access to wooded land, side lots, and hard-to-reach areas.',
    },
  ]

  const projects = [
    'Overgrown house lots',
    'Trail systems',
    'Property edge cleanup',
    'Brush-heavy side yards',
  ]

  return (
    <div className="site-shell">
      <header className="hero">
        <div className="overlay" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">Baystate Land Management</div>
            <img className="brand-logo" src="/logo.png" alt="Baystate Land Management logo" />
            <h1>Land clearing that turns overgrown property into usable ground.</h1>
            <p>
              Forestry mulching, brush clearing, trail cutting, and lot cleanup for property owners in
              Southeastern Massachusetts.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#quote">Get a Free Estimate</a>
              <a className="btn btn-secondary" href="#services">View Services</a>
            </div>
            <div className="hero-tags">
              <span>Locally Focused</span>
              <span>Fast Turnaround</span>
              <span>Property First</span>
            </div>
          </div>

          <div className="hero-card">
            <h2>Service Area</h2>
            <p>Southeastern Massachusetts</p>
            <ul>
              <li>Phone: 774-400-7122</li>
              <li>Email: jaredx83xgmail.com</li>
              <li>Equipment: Bobcat with forestry mulching attachment</li>
            </ul>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="section">
          <div className="container">
            <p className="section-label">Services</p>
            <h2>Built for landowners, homeowners, and property cleanup.</h2>
            <div className="card-grid">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt-section">
          <div className="container split-grid">
            <div>
              <p className="section-label">Why choose us</p>
              <h2>Clean work. Straight answers. Real results.</h2>
              <p>
                Baystate Land Management focuses on practical land improvement using forestry mulching to
                reclaim overgrown ground with less disruption than heavy clearing.
              </p>
              <ul className="check-list">
                <li>Reduced ground disturbance</li>
                <li>Great for brush, saplings, and trails</li>
                <li>Simple quote process</li>
                <li>Ideal for small lots and access work</li>
              </ul>
            </div>
            <div className="visual-box">
              <div className="visual-top">Common project types</div>
              <div className="pill-grid">
                {projects.map((project) => (
                  <span className="pill" key={project}>{project}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="quote">
          <div className="container split-grid">
            <div>
              <p className="section-label">Request a quote</p>
              <h2>Ready to clear your property?</h2>
              <p>
                Send a few details and Baystate Land Management can review the project and reach out with next steps.
              </p>
            </div>

            <form className="quote-form" action={`mailto:jaredx83xgmail.com?subject=Baystate Land Management Quote Request`} method="post" encType="text/plain">
              <input type="text" name="Name" placeholder="Name" required />
              <input type="tel" name="Phone" placeholder="Phone" required />
              <input type="email" name="Email" placeholder="Email" required />
              <input type="text" name="Property Address" placeholder="Property Address" />
              <input type="text" name="Approx. Acreage" placeholder="Approx. Acreage" />
              <input type="text" name="Desired Timeline" placeholder="Desired Timeline" />
              <textarea name="Project Details" placeholder="Tell us about the brush, access, terrain, and what you want done" rows="6" />
              <button type="submit" className="btn btn-primary full">Send Quote Request</button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}
