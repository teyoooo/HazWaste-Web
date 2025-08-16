import React, { useEffect, useState } from 'react';
import '../../css/nonhazardous_education/nonhazardous1.css';
import { useNavigate } from 'react-router-dom';

const Nonhazardous1 = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="nonhazardous1">
      {/* Navigation */}
      <div className="nonhazardous1__nav">
        <div className="nonhazardous1__nav-buttons">
          <button 
            className="nonhazardous1__nav-button nonhazardous1__nav-button--prev" 
            onClick={() => navigate('/hazardous5')}
          >
            &#8592;
          </button>
          <button 
            className="nonhazardous1__nav-button nonhazardous1__nav-button--next" 
            onClick={() => navigate('/nonhazardous2')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="nonhazardous1__hero">
        <div className="nonhazardous1__hero-content">
          <h1 className="nonhazardous1__hero-title">Beyond the Curb</h1>
          <p className="nonhazardous1__hero-subtitle">
            What Really Happens to Your Recycled Glass and How You Can Help
          </p>
          <div className="nonhazardous1__tags">
            <span className="nonhazardous1__tag">NON-HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="nonhazardous1__content-container">
        <div className="nonhazardous1__main-content">
          <p className="nonhazardous1__intro-paragraph">
            <span className="nonhazardous1__intro-first-letter">G</span>lass is one of the most sustainable materials available, capable of being recycled indefinitely without losing quality. However, the process of glass recycling is often misunderstood. Many people assume that placing glass in the recycling bin guarantees it will be reused, but the reality is more complex.
          </p>
          <p className="nonhazardous1__section-text">
            Understanding the journey of recycled glass and the challenges it faces can help individuals make informed decisions that improve recycling outcomes.
          </p>

          {/* Image */}
          <div className="nonhazardous1__image-container">
            <img src="/assets/nh1.png" alt="Person working on laptop" className="nonhazardous1__image" />
          </div>

          {/* Content Section - Recycling Process */}
          <div id="process-section" className="nonhazardous1__content-section">
            <h2 className="nonhazardous1__section-title">The Glass Recycling Process: From Collection to Reuse</h2>
            <ol className="nonhazardous1__section-list nonhazardous1__section-list--ordered">
              <li className="nonhazardous1__section-item">
                <h3 className="nonhazardous1__section-subtitle">Collection and Sorting</h3>
                <p className="nonhazardous1__section-text">
                  Recycled glass is collected from curbside bins, drop-off centers, and commercial sources.
                </p>
                <p className="nonhazardous1__section-text">
                  Contamination is a major issue; glass mixed with non-recyclables (e.g., ceramics, food residue) can be rejected or downgraded in quality.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <h3 className="nonhazardous1__section-subtitle">Transportation to a Recycling Facility</h3>
                <p className="nonhazardous1__section-text">
                  Once collected, the glass is transported to a Materials Recovery Facility (MRF) where it is sorted by color (clear, green, brown) and quality.
                </p>
                <p className="nonhazardous1__section-text">
                  Some facilities use optical sorting technology to automate the process and improve efficiency.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <h3 className="nonhazardous1__section-subtitle">Crushing and Cleaning</h3>
                <p className="nonhazardous1__section-text">
                  The sorted glass is crushed into small pieces called "cullet."
                </p>
                <p className="nonhazardous1__section-text">
                  It is then cleaned to remove labels, metals, and other impurities.
                </p>
                <p className="nonhazardous1__section-text">
                  Cullet is a highly valuable raw material as it requires less energy to melt compared to virgin glass.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <h3 className="nonhazardous1__section-subtitle">Melting and Remanufacturing</h3>
                <p className="nonhazardous1__section-text">
                  The cullet is melted in a furnace at temperatures over 2,600°F (1,400°C).
                </p>
                <p className="nonhazardous1__section-text">
                  Once melted, it is molded into new glass products such as bottles, jars, and fiberglass insulation.
                </p>
                <p className="nonhazardous1__section-text">
                  Using cullet in glass production reduces energy consumption by 30% and cuts carbon emissions significantly.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Benefits */}
          <div className="nonhazardous1__content-section">
            <h2 className="nonhazardous1__section-title">The Environmental Benefits of Glass Recycling</h2>
            <ul className="nonhazardous1__section-list nonhazardous1__section-list--unordered">
              <li className="nonhazardous1__section-item">
                <strong>Reduces Landfill Waste:</strong> Glass takes over one million years to decompose in landfills.
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Saves Energy:</strong> Recycling one ton of glass saves 42 kWh of energy, enough to power a home for a day.
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Cuts CO<sub>2</sub> Emissions:</strong> For every six tons of recycled glass used, one ton of CO<sub>2</sub> is saved.
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Conserves Natural Resources:</strong> Using cullet reduces the need for virgin materials like sand, soda ash, and limestone, protecting ecosystems from excessive mining.
              </li>
            </ul>
          </div>

          {/* Video Section */}
          <div id="video-section" className="nonhazardous1__video-container">
            <video controls className="nonhazardous1__video">
              <source src="/assets/nh1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Misconceptions */}
          <div className="nonhazardous1__content-section">
            <h2 className="nonhazardous1__section-title">Common Misconceptions About Glass Recycling</h2>
            <ul className="nonhazardous1__section-list nonhazardous1__section-list--unordered">
              <li className="nonhazardous1__section-item">
                <strong>"All Glass is Recyclable Everywhere"</strong>
                <p className="nonhazardous1__section-text">
                  While glass is infinitely recyclable, some municipalities do not accept it due to high transportation costs and contamination issues.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <strong>"Broken Glass Can't Be Recycled"</strong>
                <p className="nonhazardous1__section-text">
                  Broken glass can be recycled if it is clean and sorted properly, but some recycling programs reject it due to safety concerns.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <strong>"Recycled Glass is Lower Quality"</strong>
                <p className="nonhazardous1__section-text">
                  Recycled glass maintains the same quality as new glass and can be used repeatedly in manufacturing.
                </p>
              </li>
            </ul>
          </div>

          {/* Content Section - How to Help */}
          <div className="nonhazardous1__content-section">
            <h2 className="nonhazardous1__section-title">How Individuals Can Improve Glass Recycling</h2>
            <ul className="nonhazardous1__section-list nonhazardous1__section-list--unordered">
              <li className="nonhazardous1__section-item">
                <strong>Follow Local Recycling Guidelines</strong>
                <p className="nonhazardous1__section-text">
                  Check with your local waste management service to see what types of glass are accepted. Some areas require glass to be separated from other recyclables.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Reduce Contamination</strong>
                <p className="nonhazardous1__section-text">
                  Rinse glass containers before recycling to remove food residue. Remove non-glass components like metal lids and plastic labels.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Support Glass Recycling Programs</strong>
                <p className="nonhazardous1__section-text">
                  Advocate for improved glass recycling infrastructure in your community. Encourage local businesses to participate in bottle return programs.
                </p>
              </li>
              <li className="nonhazardous1__section-item">
                <strong>Repurpose and Reuse</strong>
                <p className="nonhazardous1__section-text">
                  Use glass jars and bottles for storage, DIY projects, or garden decorations instead of discarding them.
                </p>
              </li>
            </ul>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="nonhazardous1__quote">
            Recycling glass is an essential part of sustainable waste management, but it requires proper sorting, processing, and consumer participation to be truly effective. By understanding what happens beyond the curb and adopting responsible recycling habits, individuals and communities can contribute to a more efficient and environmentally friendly glass recycling system. Whether by reducing contamination, advocating for better programs, or finding creative ways to reuse glass, everyone can play a role in ensuring this valuable material remains part of a circular economy.
          </div>
        </div>

        {/* Sidebar */}
        <div className="nonhazardous1__sidebar">
          <div className="nonhazardous1__sidebar-section">
            <h3 className="nonhazardous1__sidebar-title">Sections</h3>
            <a href="#process-section" className="nonhazardous1__sidebar-link">Recycling Process</a>
            <a href="#video-section" className="nonhazardous1__sidebar-link">Video</a>
            <a href="#conclusion-section" className="nonhazardous1__sidebar-link">Conclusion</a>
          </div>

          <div className="nonhazardous1__sidebar-section">
            <h3 className="nonhazardous1__sidebar-title">Written by</h3>
            <div className="nonhazardous1__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="nonhazardous1__author-image" />
              <div>
                <p className="nonhazardous1__author-name">HazWaste Admin</p>
                <p className="nonhazardous1__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="nonhazardous1__sidebar-section">
            <h3 className="nonhazardous1__sidebar-title">Contributors</h3>
            <div className="nonhazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous1__contributor-image" />
              <div>
                <p className="nonhazardous1__contributor-name">Jaylord Franz Baribar</p>
                <p className="nonhazardous1__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="nonhazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous1__contributor-image" />
              <div>
                <p className="nonhazardous1__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="nonhazardous1__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="nonhazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous1__contributor-image" />
              <div>
                <p className="nonhazardous1__contributor-name">Mark Ranier Maestre</p>
                <p className="nonhazardous1__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="nonhazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous1__contributor-image" />
              <div>
                <p className="nonhazardous1__contributor-name">Theodore Palma</p>
                <p className="nonhazardous1__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nonhazardous1;