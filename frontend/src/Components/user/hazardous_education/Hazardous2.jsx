import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../../css/hazardous_education/hazardous2.css";

const Hazardous2 = () => {
  const navigate = useNavigate();

  return (
    <div className="hazardous2">
      {/* Navigation */}
      <div className="hazardous2__nav">
        <div className="hazardous2__nav-buttons">
          <button 
            className="hazardous2__nav-button hazardous2__nav-button--prev" 
            onClick={() => navigate('/hazardous1')}
          >
            &#8592;
          </button>
          <button 
            className="hazardous2__nav-button hazardous2__nav-button--next" 
            onClick={() => navigate('/hazardous3')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hazardous2__hero">
        <div className="hazardous2__hero-content">
          <h1 className="hazardous2__hero-title">E-Waste Crisis</h1>
          <p className="hazardous2__hero-subtitle">
            Why Your Old Gadgets Could Be Poisoning the Planet
          </p>
          <div className="hazardous2__tags">
            <span className="hazardous2__tag">HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="hazardous2__content-container">
        <div className="hazardous2__main-content">
          <p className="hazardous2__intro-paragraph">
            <span className="hazardous2__intro-first-letter">T</span>he rapid advancement of technology has led to an ever-growing pile of discarded electronic devices, commonly known as electronic waste or e-waste. From outdated smartphones and obsolete laptops to broken televisions and used batteries, the improper disposal of these gadgets poses severe environmental and health risks.
          </p>
          <p className="hazardous2__section-text">
            As global e-waste generation reaches record highs, it is crucial to understand its impact and explore sustainable solutions.
          </p>

          {/* Image */}
          <div className="hazardous2__image-container">
            <img src="/assets/h2.png" alt="E-waste disposal" className="hazardous2__image" />
          </div>

          {/* Content Section - Impact */}
          <div id="impact-section" className="hazardous2__content-section">
            <h2 className="hazardous2__section-title">The Environmental Impact of E-Waste</h2>
            <ol className="hazardous2__section-list hazardous2__section-list--ordered">
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Toxic Chemical Contamination</h3>
                <p className="hazardous2__section-text">
                  Electronic devices contain hazardous substances such as lead, mercury, cadmium, and brominated flame retardants.
                </p>
                <p className="hazardous2__section-text">
                  When improperly discarded in landfills, these chemicals leach into the soil and groundwater, contaminating ecosystems.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Air Pollution from Open Burning</h3>
                <p className="hazardous2__section-text">
                  In many developing countries, e-waste is burned to extract valuable metals, releasing toxic fumes into the atmosphere.
                </p>
                <p className="hazardous2__section-text">
                  The burning of plastics and circuit boards emits dioxins and furans, which contribute to respiratory diseases and environmental degradation.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Soil and Water Pollution</h3>
                <p className="hazardous2__section-text">
                  Heavy metals from disposed electronics seep into the soil, affecting plant and animal life.
                </p>
                <p className="hazardous2__section-text">
                  Contaminated water sources lead to bioaccumulation of toxins in the food chain, affecting human health and biodiversity.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="hazardous2__video-container">
            <video controls className="hazardous2__video">
              <source src="/assets/h2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Statistics */}
          <div className="hazardous2__content-section">
            <h2 className="hazardous2__section-title">Statistics on E-Waste Generation</h2>
            <ol className="hazardous2__section-list hazardous2__section-list--ordered">
              <li className="hazardous2__section-item">
                <p className="hazardous2__section-text">
                  According to the Global E-Waste Monitor 2023, the world generated <strong>57.4 million metric tons</strong> of e-waste in 2021, and this figure is projected to increase by <strong>2 million metric tons annually</strong>.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <p className="hazardous2__section-text">
                  Only <strong>17.4%</strong> of e-waste is formally collected and recycled, with the rest ending up in landfills or informal recycling sectors.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <p className="hazardous2__section-text">
                  The <strong>United States and China</strong> are the largest e-waste producers, collectively generating over <strong>30% of global e-waste</strong>.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <p className="hazardous2__section-text">
                  The average smartphone has a lifespan of <strong>2-3 years</strong>, contributing significantly to the growing electronic waste problem.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Solutions */}
          <div className="hazardous2__content-section">
            <h2 className="hazardous2__section-title">Solutions to Mitigate the E-Waste Crisis</h2>
            <ol className="hazardous2__section-list hazardous2__section-list--ordered">
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Enhancing Recycling Programs</h3>
                <p className="hazardous2__section-text">
                  Governments and organizations should strengthen formal e-waste recycling programs to ensure safe and efficient processing of electronic waste.
                </p>
                <p className="hazardous2__section-text">
                  Certified e-waste recyclers use eco-friendly methods to recover valuable materials while minimizing pollution.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Extended Producer Responsibility (EPR)</h3>
                <p className="hazardous2__section-text">
                  Electronics manufacturers should be required to take back old products and ensure their proper disposal or refurbishment.
                </p>
                <p className="hazardous2__section-text">
                  Some companies, like Apple and Dell, have already implemented trade-in and recycling initiatives.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Consumer Awareness and Responsible Disposal</h3>
                <p className="hazardous2__section-text">
                  Individuals should be educated on the importance of recycling electronics at designated collection centers.
                </p>
                <p className="hazardous2__section-text">
                  Donating or reselling functional devices can extend their lifecycle and reduce waste generation.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Investment in Sustainable Tech Design</h3>
                <p className="hazardous2__section-text">
                  Tech companies should design products with modular components, making repairs and upgrades easier instead of encouraging a throwaway culture.
                </p>
                <p className="hazardous2__section-text">
                  Using biodegradable and non-toxic materials in electronics can help minimize environmental harm.
                </p>
              </li>
              <li className="hazardous2__section-item">
                <h3 className="hazardous2__section-subtitle">Government Policies and Global Collaboration</h3>
                <p className="hazardous2__section-text">
                  Stricter regulations on e-waste exports to developing nations can prevent hazardous informal recycling practices.
                </p>
                <p className="hazardous2__section-text">
                  International agreements, such as the Basel Convention, aim to control the transboundary movement of hazardous waste.
                </p>
              </li>
            </ol>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="hazardous2__quote">
            The e-waste crisis is a growing environmental and public health challenge that requires urgent attention. By implementing stricter recycling regulations, promoting responsible consumer behavior, and encouraging sustainable product design, we can significantly reduce the negative impact of discarded electronics. Governments, corporations, and individuals all have a role to play in ensuring that our old gadgets do not continue to poison the planet.
          </div>
        </div>

        {/* Sidebar */}
        <div className="hazardous2__sidebar">
          <div className="hazardous2__sidebar-section">
            <h3 className="hazardous2__sidebar-title">Sections</h3>
            <a href="#impact-section" className="hazardous2__sidebar-link">Environmental Impact</a>
            <a href="#video-section" className="hazardous2__sidebar-link">Video</a>
            <a href="#conclusion-section" className="hazardous2__sidebar-link">Conclusion</a>
          </div>

          <div className="hazardous2__sidebar-section">
            <h3 className="hazardous2__sidebar-title">Written by</h3>
            <div className="hazardous2__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="hazardous2__author-image" />
              <div>
                <p className="hazardous2__author-name">HazWaste Admin</p>
                <p className="hazardous2__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="hazardous2__sidebar-section">
            <h3 className="hazardous2__sidebar-title">Contributors</h3>
            <div className="hazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous2__contributor-image" />
              <div>
                <p className="hazardous2__contributor-name">Jaylord Franz Baribar</p>
                <p className="hazardous2__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="hazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous2__contributor-image" />
              <div>
                <p className="hazardous2__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="hazardous2__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="hazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous2__contributor-image" />
              <div>
                <p className="hazardous2__contributor-name">Mark Ranier Maestre</p>
                <p className="hazardous2__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="hazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous2__contributor-image" />
              <div>
                <p className="hazardous2__contributor-name">Theodore Palma</p>
                <p className="hazardous2__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazardous2;