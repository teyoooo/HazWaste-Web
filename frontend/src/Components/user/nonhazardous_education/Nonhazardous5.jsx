import React, { useEffect, useState } from 'react';
import '../../css/nonhazardous_education/nonhazardous5.css';
import { useNavigate } from 'react-router-dom';

const Nonhazardous5 = () => {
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
    <div className="nonhazardous5">
      {/* Navigation */}
      <div className="nonhazardous5__nav">
        <div className="nonhazardous5__nav-buttons">
          <button 
            className="nonhazardous5__nav-button nonhazardous5__nav-button--prev" 
            onClick={() => navigate('/nonhazardous4')}
          >
            &#8592;
          </button>
          <button 
            className="nonhazardous5__nav-button nonhazardous5__nav-button--next" 
            onClick={() => navigate('/hazardous1')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="nonhazardous5__hero">
        <div className="nonhazardous5__hero-content">
          <h1 className="nonhazardous5__hero-title">The Plastic Predicament</h1>
          <p className="nonhazardous5__hero-subtitle">
            Myths, Facts, and Best Practices for Effective Recycling
          </p>
          <div className="nonhazardous5__tags">
            <span className="nonhazardous5__tag">NON-HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="nonhazardous5__content-container">
        <div className="nonhazardous5__main-content">
          <p className="nonhazardous5__intro-paragraph">
            <span className="nonhazardous5__intro-first-letter">P</span>lastic waste is one of the most pressing environmental challenges of our time. While recycling is often presented as a solution, confusion and misinformation abound, leading to inefficiencies in the process. Many people believe that all plastics are recyclable or that recycling alone can solve the plastic crisis.
          </p>
          <p className="nonhazardous5__section-text">
            This article aims to debunk common myths, present key facts, and outline best practices for effective plastic recycling.
          </p>

          {/* Image */}
          <div className="nonhazardous5__image-container">
            <img src="/assets/nh5.png" alt="Plastic recycling information" className="nonhazardous5__image" />
          </div>

          {/* Content Section - Myths and Facts */}
          <div id="myths-section" className="nonhazardous5__content-section">
            <h2 className="nonhazardous5__section-title">Common Myths and Facts About Plastic Recycling</h2>
            
            <div className="nonhazardous5__myth-fact">
              <h3 className="nonhazardous5__section-subtitle">Myth: All plastics are recyclable</h3>
              <p className="nonhazardous5__section-text">
                <strong>Fact:</strong> Not all plastics can be recycled. Plastics are categorized into seven types, 
                and many municipal recycling programs only accept types 1 (PET) and 2 (HDPE). Types 3-7, including 
                PVC and polystyrene, are more challenging to recycle and often end up in landfills.
              </p>
            </div>

            <div className="nonhazardous5__myth-fact">
              <h3 className="nonhazardous5__section-subtitle">Myth: Throwing plastic in the recycling bin guarantees it gets recycled</h3>
              <p className="nonhazardous5__section-text">
                <strong>Fact:</strong> A large portion of plastic waste is not actually recycled. According to the OECD, 
                only 9% of global plastic waste is successfully recycled, while 19% is incinerated and the rest is landfilled 
                or leaked into the environment.
              </p>
            </div>

            <div className="nonhazardous5__myth-fact">
              <h3 className="nonhazardous5__section-subtitle">Myth: Biodegradable plastics are the perfect solution</h3>
              <p className="nonhazardous5__section-text">
                <strong>Fact:</strong> Biodegradable plastics require specific conditions to break down and often do not 
                degrade properly in landfills or oceans. Some produce microplastics, contributing to pollution.
              </p>
            </div>

            <div className="nonhazardous5__myth-fact">
              <h3 className="nonhazardous5__section-subtitle">Myth: Recycling plastic uses more energy than producing new plastic</h3>
              <p className="nonhazardous5__section-text">
                <strong>Fact:</strong> Recycling plastic requires up to 88% less energy than producing virgin plastic. 
                It also reduces the demand for fossil fuel extraction, lowering carbon emissions.
              </p>
            </div>

            <div className="nonhazardous5__myth-fact">
              <h3 className="nonhazardous5__section-subtitle">Myth: Single-use plastics can always be recycled</h3>
              <p className="nonhazardous5__section-text">
                <strong>Fact:</strong> Many single-use plastics, like plastic straws, utensils, and wrappers, are too small 
                or contaminated to be processed by standard recycling facilities, making them difficult to recycle effectively.
              </p>
            </div>
          </div>

          {/* Content Section - Environmental Impact */}
          <div className="nonhazardous5__content-section">
            <h2 className="nonhazardous5__section-title">The Environmental Impact of Plastic Waste</h2>
            
            <div className="nonhazardous5__impact">
              <h3 className="nonhazardous5__section-subtitle">Marine Pollution</h3>
              <p className="nonhazardous5__section-text">
                Over 8 million tons of plastic enter the ocean each year, harming marine life and ecosystems.
              </p>
            </div>

            <div className="nonhazardous5__impact">
              <h3 className="nonhazardous5__section-subtitle">Microplastic Contamination</h3>
              <p className="nonhazardous5__section-text">
                Studies show that microplastics are present in human blood, drinking water, and food, posing unknown health risks.
              </p>
            </div>

            <div className="nonhazardous5__impact">
              <h3 className="nonhazardous5__section-subtitle">Carbon Footprint</h3>
              <p className="nonhazardous5__section-text">
                Plastic production contributes to 3.4% of global greenhouse gas emissions, exacerbating climate change.
              </p>
            </div>
          </div>

          {/* Video Section */}
          <div id="video-section" className="nonhazardous5__video-container">
            <video controls className="nonhazardous5__video">
              <source src="/assets/nh5.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Best Practices */}
          <div className="nonhazardous5__content-section">
            <h2 className="nonhazardous5__section-title">Best Practices for Effective Plastic Recycling</h2>
            
            <div className="nonhazardous5__practice">
              <h3 className="nonhazardous5__section-subtitle">Know Your Plastics</h3>
              <p className="nonhazardous5__section-text">Check the recycling codes (1-7) on plastic items and sort them accordingly.</p>
              <p className="nonhazardous5__section-text">Avoid non-recyclable plastics like polystyrene (Styrofoam) and PVC.</p>
            </div>

            <div className="nonhazardous5__practice">
              <h3 className="nonhazardous5__section-subtitle">Clean and Dry Your Plastics</h3>
              <p className="nonhazardous5__section-text">Contaminated plastics (e.g., food-stained containers) are often rejected.</p>
              <p className="nonhazardous5__section-text">Rinse and dry items before placing them in the recycling bin.</p>
            </div>

            <div className="nonhazardous5__practice">
              <h3 className="nonhazardous5__section-subtitle">Avoid Wishcycling</h3>
              <p className="nonhazardous5__section-text">
                Placing non-recyclable items in the bin disrupts the recycling process and increases costs for facilities.
              </p>
              <p className="nonhazardous5__section-text">Only recycle items that your local program accepts.</p>
            </div>

            <div className="nonhazardous5__practice">
              <h3 className="nonhazardous5__section-subtitle">Reduce and Reuse First</h3>
              <p className="nonhazardous5__section-text">
                Recycling should be the last resort. Reduce plastic use by opting for reusable alternatives like metal straws, cloth bags, and glass containers.
              </p>
            </div>

            <div className="nonhazardous5__practice">
              <h3 className="nonhazardous5__section-subtitle">Support Innovative Recycling Programs</h3>
              <p className="nonhazardous5__section-text">Companies like Terracycle and Loop offer solutions for difficult-to-recycle plastics.</p>
              <p className="nonhazardous5__section-text">Some brands now use chemical recycling to break down plastics into reusable materials.</p>
            </div>
          </div>

          {/* Content Section - Future Trends */}
          <div className="nonhazardous5__content-section">
            <h2 className="nonhazardous5__section-title">The Future of Plastic Recycling</h2>
            
            <div className="nonhazardous5__future-trend">
              <h3 className="nonhazardous5__section-subtitle">Advanced Technologies</h3>
              <p className="nonhazardous5__section-text">AI and robotics are being integrated into sorting facilities to improve efficiency.</p>
            </div>

            <div className="nonhazardous5__future-trend">
              <h3 className="nonhazardous5__section-subtitle">Legislation</h3>
              <p className="nonhazardous5__section-text">Countries like Canada and the EU are enforcing bans on single-use plastics and promoting Extended Producer Responsibility (EPR) programs.</p>
            </div>

            <div className="nonhazardous5__future-trend">
              <h3 className="nonhazardous5__section-subtitle">Consumer Action</h3>
              <p className="nonhazardous5__section-text">Public awareness campaigns are encouraging responsible plastic consumption and disposal.</p>
            </div>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="nonhazardous5__quote">
            While plastic recycling is crucial, it is not a standalone solution to plastic pollution. Understanding myths, following best practices, and supporting sustainable innovations can help reduce plastic waste's environmental impact. By taking proactive steps, individuals and businesses can contribute to a more effective and sustainable recycling system.
          </div>
        </div>

        {/* Sidebar */}
        <div className="nonhazardous5__sidebar">
          <div className="nonhazardous5__sidebar-section">
            <h3 className="nonhazardous5__sidebar-title">Sections</h3>
            <a href="#myths-section" className="nonhazardous5__sidebar-link">Myths and Facts</a>
            <a href="#video-section" className="nonhazardous5__sidebar-link">Video</a>
            <a href="#conclusion-section" className="nonhazardous5__sidebar-link">Conclusion</a>
          </div>

          <div className="nonhazardous5__sidebar-section">
            <h3 className="nonhazardous5__sidebar-title">Written by</h3>
            <div className="nonhazardous5__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="nonhazardous5__author-image" />
              <div>
                <p className="nonhazardous5__author-name">HazWaste Admin</p>
                <p className="nonhazardous5__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="nonhazardous5__sidebar-section">
            <h3 className="nonhazardous5__sidebar-title">Contributors</h3>
            <div className="nonhazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous5__contributor-image" />
              <div>
                <p className="nonhazardous5__contributor-name">Jaylord Franz Baribar</p>
                <p className="nonhazardous5__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="nonhazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous5__contributor-image" />
              <div>
                <p className="nonhazardous5__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="nonhazardous5__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="nonhazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous5__contributor-image" />
              <div>
                <p className="nonhazardous5__contributor-name">Mark Ranier Maestre</p>
                <p className="nonhazardous5__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="nonhazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous5__contributor-image" />
              <div>
                <p className="nonhazardous5__contributor-name">Theodore Palma</p>
                <p className="nonhazardous5__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nonhazardous5;