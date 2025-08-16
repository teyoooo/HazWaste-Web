import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../../css/hazardous_education/hazardous4.css";

const Hazardous4 = () => {
  const navigate = useNavigate();

  return (
    <div className="hazardous4">
      {/* Navigation */}
      <div className="hazardous4__nav">
        <div className="hazardous4__nav-buttons">
          <button 
            className="hazardous4__nav-button hazardous4__nav-button--prev" 
            onClick={() => navigate('/hazardous3')}
          >
            &#8592;
          </button>
          <button 
            className="hazardous4__nav-button hazardous4__nav-button--next" 
            onClick={() => navigate('/hazardous5')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hazardous4__hero">
        <div className="hazardous4__hero-content">
          <h1 className="hazardous4__hero-title">More Than Just a Mess</h1>
          <p className="hazardous4__hero-subtitle">
            The Right Way to Dispose of Paint and Protect Our Waterways
          </p>
          <div className="hazardous4__tags">
            <span className="hazardous4__tag">HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="hazardous4__content-container">
        <div className="hazardous4__main-content">
          <p className="hazardous4__intro-paragraph">
            <span className="hazardous4__intro-first-letter">P</span>aint is an essential component of home improvement, construction, and artistic projects, but improper disposal can have devastating effects on the environment, particularly our waterways. Many types of paint contain harmful chemicals that, when disposed of incorrectly, contaminate soil, rivers, lakes, and even drinking water sources. Understanding the right disposal methods for different types of paint is crucial to protecting ecosystems and public health.
          </p>
          <p className="hazardous4__section-text">
            This article explores the environmental impact of improper paint disposal, best practices for responsible disposal, and relevant regulations that individuals and businesses should follow.
          </p>

          {/* Image */}
          <div className="hazardous4__image-container">
            <img src="/assets/h4.png" alt="Paint disposal" className="hazardous4__image" />
          </div>

          {/* Content Section - Impact */}
          <div id="impact-section" className="hazardous4__content-section">
            <h2 className="hazardous4__section-title">The Environmental Impact of Improper Paint Disposal</h2>
            <ol className="hazardous4__section-list hazardous4__section-list--ordered">
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Water Contamination</h3>
                <p className="hazardous4__section-text">
                  Paint contains heavy metals, volatile organic compounds (VOCs), and toxic additives that can seep into groundwater or be washed into storm drains.
                </p>
                <p className="hazardous4__section-text">
                  Even small amounts of paint can disrupt aquatic ecosystems, affecting fish, amphibians, and other marine life.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Soil Pollution</h3>
                <p className="hazardous4__section-text">
                  Disposing of paint by pouring it onto the ground or into landfills can lead to soil contamination.
                </p>
                <p className="hazardous4__section-text">
                  Toxic chemicals in paint can degrade soil quality, making it uninhabitable for plant and microbial life.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Air Pollution</h3>
                <p className="hazardous4__section-text">
                  Oil-based paints release VOCs into the atmosphere, contributing to air pollution and respiratory issues in humans.
                </p>
                <p className="hazardous4__section-text">
                  Improperly stored or disposed paint can release hazardous fumes, impacting air quality.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Impact on Wildlife and Public Health</h3>
                <p className="hazardous4__section-text">
                  Animals that come into contact with improperly disposed paint may suffer from poisoning and health complications.
                </p>
                <p className="hazardous4__section-text">
                  Humans exposed to contaminated water sources can experience skin irritation, respiratory problems, and long-term health issues due to heavy metal accumulation.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Best Practices */}
          <div className="hazardous4__content-section">
            <h2 className="hazardous4__section-title">Best Practices for Disposing of Different Types of Paint</h2>
            <ol className="hazardous4__section-list hazardous4__section-list--ordered">
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Water-Based (Latex) Paint Disposal</h3>
                <p className="hazardous4__section-text">
                  <strong>Dry It Out:</strong> Small amounts of leftover latex paint can be dried out by leaving the lid off in a well-ventilated area or mixing it with absorbents like cat litter or sawdust.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Curbside Collection:</strong> Some municipalities allow dried-out paint cans to be placed with regular household waste, but it's essential to check local regulations.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Recycling:</strong> Many communities have paint recycling programs that accept latex paint for repurposing and reuse.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Oil-Based Paint Disposal</h3>
                <p className="hazardous4__section-text">
                  <strong>Hazardous Waste Facilities:</strong> Oil-based paints contain solvents and flammable substances, making them hazardous waste that must be taken to a certified disposal facility.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Never Pour Down the Drain:</strong> Even small amounts of oil-based paint can contaminate water sources and harm plumbing systems.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Donation Programs:</strong> Some organizations accept unused oil-based paint for reuse in community projects.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Spray Paint Disposal</h3>
                <p className="hazardous4__section-text">
                  <strong>Empty Cans Properly:</strong> Completely empty aerosol cans can sometimes be recycled, depending on local waste management policies.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Hazardous Waste Collection:</strong> Partially full cans should be taken to hazardous waste facilities to prevent the release of harmful chemicals into the environment.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Paint Thinners and Solvents</h3>
                <p className="hazardous4__section-text">
                  <strong>Reuse When Possible:</strong> Paint thinners can often be strained and reused for future projects.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Hazardous Waste Disposal:</strong> Leftover or contaminated solvents should be taken to designated hazardous waste collection sites.
                </p>
                <p className="hazardous4__section-text">
                  <strong>Avoid Evaporation:</strong> Never leave paint thinners open to evaporate, as they release harmful VOCs into the air.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Waterways */}
          <div className="hazardous4__content-section">
            <h2 className="hazardous4__section-title">The Importance of Protecting Our Waterways</h2>
            <ol className="hazardous4__section-list hazardous4__section-list--ordered">
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Ecosystem Preservation</h3>
                <p className="hazardous4__section-text">
                  Water pollution from improperly disposed paint disrupts the balance of aquatic life.
                </p>
                <p className="hazardous4__section-text">
                  Fish and marine organisms are particularly sensitive to toxins found in paint, leading to population declines and ecosystem instability.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Safe Drinking Water</h3>
                <p className="hazardous4__section-text">
                  Contaminated water sources can introduce heavy metals and harmful chemicals into public drinking water supplies.
                </p>
                <p className="hazardous4__section-text">
                  Preventing pollution ensures cleaner water for both human consumption and agricultural use.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Community and Public Health Benefits</h3>
                <p className="hazardous4__section-text">
                  Proper disposal of paint reduces environmental toxins that contribute to respiratory illnesses, skin conditions, and long-term health risks.
                </p>
                <p className="hazardous4__section-text">
                  Cleaner waterways benefit recreational activities like swimming, fishing, and boating.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Case Studies */}
          <div className="hazardous4__content-section">
            <h2 className="hazardous4__section-title">Case Studies: The Impact of Improper Paint Disposal</h2>
            <ol className="hazardous4__section-list hazardous4__section-list--ordered">
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Urban Water Contamination in the U.S.</h3>
                <p className="hazardous4__section-text">
                  In several U.S. cities, illegal dumping of paint into storm drains has led to costly clean-up efforts and fines for businesses violating environmental laws.
                </p>
                <p className="hazardous4__section-text">
                  Public awareness campaigns have since reduced incidents by educating residents on proper disposal methods.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">River Pollution in Europe</h3>
                <p className="hazardous4__section-text">
                  A study in Germany found that improper disposal of household chemicals, including paint, contributed significantly to heavy metal contamination in urban rivers.
                </p>
                <p className="hazardous4__section-text">
                  Strengthened regulations and recycling programs have improved water quality and reduced hazardous waste in landfills.
                </p>
              </li>
              <li className="hazardous4__section-item">
                <h3 className="hazardous4__section-subtitle">Community-Led Paint Recycling Initiatives</h3>
                <p className="hazardous4__section-text">
                  In Canada, a government-supported paint recycling program has successfully diverted millions of gallons of leftover paint from landfills.
                </p>
                <p className="hazardous4__section-text">
                  Collected paint is either reprocessed into new products or safely disposed of, reducing environmental harm.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="hazardous4__video-container">
            <video controls className="hazardous4__video">
              <source src="/assets/h4.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="hazardous4__quote">
            Paint disposal may seem like a minor issue, but its environmental impact is significant. Proper disposal practices help protect waterways, preserve ecosystems, and maintain public health. Whether drying out latex paint for curbside disposal, taking oil-based paints to hazardous waste facilities, or participating in paint recycling programs, individuals and businesses have a responsibility to follow best practices and regulations. By making informed choices, we can collectively prevent pollution, conserve resources, and ensure cleaner, safer communities for future generations.
          </div>
        </div>

        {/* Sidebar */}
        <div className="hazardous4__sidebar">
          <div className="hazardous4__sidebar-section">
            <h3 className="hazardous4__sidebar-title">Sections</h3>
            <a href="#impact-section" className="hazardous4__sidebar-link">Environmental Impact</a>
            <a href="#video-section" className="hazardous4__sidebar-link">Video</a>
            <a href="#conclusion-section" className="hazardous4__sidebar-link">Conclusion</a>
          </div>

          <div className="hazardous4__sidebar-section">
            <h3 className="hazardous4__sidebar-title">Written by</h3>
            <div className="hazardous4__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="hazardous4__author-image" />
              <div>
                <p className="hazardous4__author-name">HazWaste Admin</p>
                <p className="hazardous4__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="hazardous4__sidebar-section">
            <h3 className="hazardous4__sidebar-title">Contributors</h3>
            <div className="hazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous4__contributor-image" />
              <div>
                <p className="hazardous4__contributor-name">Jaylord Franz Baribar</p>
                <p className="hazardous4__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="hazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous4__contributor-image" />
              <div>
                <p className="hazardous4__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="hazardous4__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="hazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous4__contributor-image" />
              <div>
                <p className="hazardous4__contributor-name">Mark Ranier Maestre</p>
                <p className="hazardous4__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="hazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous4__contributor-image" />
              <div>
                <p className="hazardous4__contributor-name">Theodore Palma</p>
                <p className="hazardous4__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazardous4;