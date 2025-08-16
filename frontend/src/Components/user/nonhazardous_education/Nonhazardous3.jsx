import React, { useEffect, useState } from 'react';
import '../../css/nonhazardous_education/nonhazardous3.css';
import { useNavigate } from 'react-router-dom';

const Nonhazardous3 = () => {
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
    <div className="nonhazardous3">
      {/* Navigation */}
      <div className="nonhazardous3__nav">
        <div className="nonhazardous3__nav-buttons">
          <button 
            className="nonhazardous3__nav-button nonhazardous3__nav-button--prev" 
            onClick={() => navigate('/nonhazardous2')}
          >
            &#8592;
          </button>
          <button 
            className="nonhazardous3__nav-button nonhazardous3__nav-button--next" 
            onClick={() => navigate('/nonhazardous4')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="nonhazardous3__hero">
        <div className="nonhazardous3__hero-content">
          <h1 className="nonhazardous3__hero-title">Paper Waste Revolution</h1>
          <p className="nonhazardous3__hero-subtitle">
            How Recycling Can Save Forests and Cut Pollution
          </p>
          <div className="nonhazardous3__tags">
            <span className="nonhazardous3__tag">NON-HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="nonhazardous3__content-container">
        <div className="nonhazardous3__main-content">
          <p className="nonhazardous3__intro-paragraph">
            <span className="nonhazardous3__intro-first-letter">P</span>aper is an essential part of daily life, from newspapers and office documents to packaging and books. However, the production and disposal of paper contribute significantly to deforestation, pollution, and waste accumulation. With increasing awareness of environmental conservation, recycling has emerged as a crucial solution to reduce the ecological footprint of paper use.
          </p>
          <p className="nonhazardous3__section-text">
            This article explores the current state of paper waste, its environmental impact, and the role of recycling in preserving forests and cutting pollution.
          </p>

          {/* Image */}
          <div className="nonhazardous3__image-container">
            <img src="/assets/nh3.png" alt="Person working on laptop" className="nonhazardous3__image" />
          </div>

          {/* Content Section - Current State */}
          <div id="state-section" className="nonhazardous3__content-section">
            <h2 className="nonhazardous3__section-title">The Current State of Paper Waste</h2>

            <h3 className="nonhazardous3__section-subtitle">Global Paper Consumption</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">The world produces approximately 400 million tons of paper annually.</li>
              <li className="nonhazardous3__section-item">The United States alone accounts for 67 million tons of paper consumption each year.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Paper Waste Generation</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Paper and cardboard constitute about 26% of landfill waste globally.</li>
              <li className="nonhazardous3__section-item">Over 1 billion trees are cut down annually for paper production, exacerbating deforestation.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Recycling Rates and Challenges</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Roughly 68% of paper is recycled in the U.S., but significant amounts still end up in landfills.</li>
              <li className="nonhazardous3__section-item">Contamination, lack of proper disposal infrastructure, and consumer awareness are barriers to higher recycling rates.</li>
            </ul>
          </div>

          {/* Content Section - Environmental Impact */}
          <div className="nonhazardous3__content-section">
            <h2 className="nonhazardous3__section-title">Environmental Impact of Paper Production and Disposal</h2>

            <h3 className="nonhazardous3__section-subtitle">Deforestation and Habitat Destruction</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Logging for paper production leads to forest loss, affecting biodiversity and carbon sequestration.</li>
              <li className="nonhazardous3__section-item">Forest ecosystems, home to 80% of terrestrial species, suffer from habitat destruction.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Water and Energy Consumption</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Paper production is highly water-intensive, requiring 10 liters of water per A4 sheet.</li>
              <li className="nonhazardous3__section-item">Manufacturing new paper consumes 70% more energy compared to recycling used paper.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Pollution from Pulp and Paper Mills</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Paper manufacturing is one of the largest industrial polluters, releasing dioxins, chlorine, and heavy metals into water bodies.</li>
              <li className="nonhazardous3__section-item">The process emits over 200 million tons of CO₂ annually, contributing to climate change.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Landfill and Incineration Issues</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Paper in landfills generates methane, a greenhouse gas 25 times more potent than CO₂.</li>
              <li className="nonhazardous3__section-item">Incineration of paper waste releases toxins that degrade air quality and human health.</li>
            </ul>
          </div>

          {/* Video Section */}
          <div id="video-section" className="nonhazardous3__video-container">
            <video controls className="nonhazardous3__video">
              <source src="/assets/nh3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Recycling Benefits */}
          <div className="nonhazardous3__content-section">
            <h2 className="nonhazardous3__section-title">How Recycling Saves Forests and Reduces Pollution</h2>

            <h3 className="nonhazardous3__section-subtitle">Preserving Natural Forests</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Recycling one ton of paper saves 17 trees, reducing the need for virgin wood pulp.</li>
              <li className="nonhazardous3__section-item">Sustainable forestry practices combined with recycling can significantly lower deforestation rates.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Reducing Energy and Water Usage</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Producing recycled paper uses 40% less energy and requires far less water than making virgin paper.</li>
              <li className="nonhazardous3__section-item">Recycled paper reduces the demand for tree harvesting and the carbon footprint of transportation.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Lowering Greenhouse Gas Emissions</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Recycling paper decreases carbon emissions by 50% compared to landfill disposal.</li>
              <li className="nonhazardous3__section-item">It prevents methane generation from decomposing paper waste.</li>
            </ul>
          </div>

          {/* Content Section - Practical Steps */}
          <div className="nonhazardous3__content-section">
            <h2 className="nonhazardous3__section-title">Practical Steps for Individuals and Businesses</h2>

            <h3 className="nonhazardous3__section-subtitle">Individuals</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Separate paper waste from general trash and recycle it properly.</li>
              <li className="nonhazardous3__section-item">Use digital alternatives to reduce unnecessary printing.</li>
              <li className="nonhazardous3__section-item">Purchase recycled paper products to support the industry.</li>
            </ul>

            <h3 className="nonhazardous3__section-subtitle">Businesses and Institutions</h3>
            <ul className="nonhazardous3__section-list nonhazardous3__section-list--unordered">
              <li className="nonhazardous3__section-item">Implement paperless policies and encourage electronic documentation.</li>
              <li className="nonhazardous3__section-item">Partner with certified recycling programs to ensure responsible disposal.</li>
              <li className="nonhazardous3__section-item">Promote employee engagement in sustainability efforts.</li>
            </ul>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="nonhazardous3__quote">
            Recycling paper is one of the most effective ways to reduce deforestation, conserve energy, and minimize pollution. While significant progress has been made, there is still room for improvement in global recycling rates. By making conscious choices, individuals, businesses, and governments can drive a paper waste revolution that safeguards the environment for future generations. The next time you discard a piece of paper, remember that recycling it can help save trees, reduce pollution, and create a greener planet.
          </div>
        </div>

        {/* Sidebar */}
        <div className="nonhazardous3__sidebar">
          <div className="nonhazardous3__sidebar-section">
            <h3 className="nonhazardous3__sidebar-title">Sections</h3>
            <a href="#state-section" className="nonhazardous3__sidebar-link">Current State</a>
            <a href="#video-section" className="nonhazardous3__sidebar-link">Video</a>
            <a href="#conclusion-section" className="nonhazardous3__sidebar-link">Conclusion</a>
          </div>

          <div className="nonhazardous3__sidebar-section">
            <h3 className="nonhazardous3__sidebar-title">Written by</h3>
            <div className="nonhazardous3__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="nonhazardous3__author-image" />
              <div>
                <p className="nonhazardous3__author-name">HazWaste Admin</p>
                <p className="nonhazardous3__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="nonhazardous3__sidebar-section">
            <h3 className="nonhazardous3__sidebar-title">Contributors</h3>
            <div className="nonhazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous3__contributor-image" />
              <div>
                <p className="nonhazardous3__contributor-name">Jaylord Franz Baribar</p>
                <p className="nonhazardous3__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="nonhazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous3__contributor-image" />
              <div>
                <p className="nonhazardous3__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="nonhazardous3__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="nonhazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous3__contributor-image" />
              <div>
                <p className="nonhazardous3__contributor-name">Mark Ranier Maestre</p>
                <p className="nonhazardous3__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="nonhazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous3__contributor-image" />
              <div>
                <p className="nonhazardous3__contributor-name">Theodore Palma</p>
                <p className="nonhazardous3__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nonhazardous3;