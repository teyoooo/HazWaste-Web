import React, { useEffect, useState } from 'react';
import '../../css/nonhazardous_education/nonhazardous4.css';
import { useNavigate } from 'react-router-dom';

const Nonhazardous4 = () => {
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
    <div className="nonhazardous4">
      {/* Navigation */}
      <div className="nonhazardous4__nav">
        <div className="nonhazardous4__nav-buttons">
          <button 
            className="nonhazardous4__nav-button nonhazardous4__nav-button--prev" 
            onClick={() => navigate('/nonhazardous3')}
          >
            &#8592;
          </button>
          <button 
            className="nonhazardous4__nav-button nonhazardous4__nav-button--next" 
            onClick={() => navigate('/nonhazardous5')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="nonhazardous4__hero">
        <div className="nonhazardous4__hero-content">
          <h1 className="nonhazardous4__hero-title">Scrap to Sustainability</h1>
          <p className="nonhazardous4__hero-subtitle">
            The Environmental and Economic Benefits of Metal Recycling
          </p>
          <div className="nonhazardous4__tags">
            <span className="nonhazardous4__tag">NON-HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="nonhazardous4__content-container">
        <div className="nonhazardous4__main-content">
          <p className="nonhazardous4__intro-paragraph">
            <span className="nonhazardous4__intro-first-letter">M</span>etal recycling plays a crucial role in environmental conservation and economic growth. Unlike many materials, metals can be recycled indefinitely without losing their properties, making them a sustainable resource. This process significantly reduces landfill waste, conserves natural resources, and lowers greenhouse gas emissions.
          </p>
          <p className="nonhazardous4__section-text">
            Additionally, the metal recycling industry generates economic benefits such as job creation, cost savings for manufacturers, and increased revenue from reclaimed materials. Understanding the full scope of these benefits can help drive more efficient recycling efforts worldwide.
          </p>

          {/* Image */}
          <div className="nonhazardous4__image-container">
            <img src="/assets/nh4.png" alt="Metal recycling process" className="nonhazardous4__image" />
          </div>

          {/* Content Section - Environmental Benefits */}
          <div id="environment-section" className="nonhazardous4__content-section">
            <h2 className="nonhazardous4__section-title">Environmental Benefits of Metal Recycling</h2>
            <ol className="nonhazardous4__section-list nonhazardous4__section-list--ordered">
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Reducing Landfill Waste</h3>
                <p className="nonhazardous4__section-text">
                  Millions of tons of scrap metal end up in landfills each year, occupying valuable space and contributing to environmental pollution.
                </p>
                <p className="nonhazardous4__section-text">
                  Recycling metal keeps these materials out of landfills, reducing soil and water contamination from rusting and corroding metals.
                </p>
              </li>
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Conserving Natural Resources</h3>
                <p className="nonhazardous4__section-text">
                  Extracting raw metals from ores requires extensive mining, which leads to deforestation, soil erosion, and habitat destruction.
                </p>
                <p className="nonhazardous4__section-text">
                  Recycling one ton of steel conserves approximately 2,500 pounds of iron ore, 1,400 pounds of coal, and 120 pounds of limestone.
                </p>
                <p className="nonhazardous4__section-text">
                  Aluminum recycling saves 95% of the energy required to produce new aluminum from bauxite ore.
                </p>
              </li>
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Lowering Greenhouse Gas Emissions</h3>
                <p className="nonhazardous4__section-text">
                  Mining and refining metals produce high levels of carbon dioxide (CO₂) and other greenhouse gases.
                </p>
                <p className="nonhazardous4__section-text">
                  The U.S. Environmental Protection Agency (EPA) estimates that recycling steel can cut CO₂ emissions by 58% compared to new steel production.
                </p>
                <p className="nonhazardous4__section-text">
                  Copper recycling reduces energy use by 85%, and lead recycling cuts emissions by 99%.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Economic Benefits */}
          <div className="nonhazardous4__content-section">
            <h2 className="nonhazardous4__section-title">Economic Benefits of Metal Recycling</h2>
            <ol className="nonhazardous4__section-list nonhazardous4__section-list--ordered">
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Job Creation in the Recycling Industry</h3>
                <p className="nonhazardous4__section-text">
                  The metal recycling industry employs thousands of workers in collection, processing, and manufacturing.
                </p>
                <p className="nonhazardous4__section-text">
                  According to the Institute of Scrap Recycling Industries (ISRI), metal recycling supports over 500,000 jobs in the U.S. alone.
                </p>
                <p className="nonhazardous4__section-text">
                  Recycling facilities provide stable employment and contribute to local economies.
                </p>
              </li>
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Cost Savings for Manufacturers</h3>
                <p className="nonhazardous4__section-text">
                  Producing new metal from raw ore is expensive and energy-intensive.
                </p>
                <p className="nonhazardous4__section-text">
                  Using recycled metals allows manufacturers to lower production costs, which can lead to reduced prices for consumers.
                </p>
                <p className="nonhazardous4__section-text">
                  Industries such as automotive, construction, and electronics benefit from affordable, high-quality recycled metals.
                </p>
              </li>
              <li className="nonhazardous4__section-item">
                <h3 className="nonhazardous4__section-subtitle">Revenue from Recycled Materials</h3>
                <p className="nonhazardous4__section-text">
                  Scrap metal is a valuable commodity, with global markets buying and selling recycled steel, aluminum, copper, and other metals.
                </p>
                <p className="nonhazardous4__section-text">
                  In 2022, the global scrap metal recycling market was valued at over $60 billion and is expected to grow steadily.
                </p>
                <p className="nonhazardous4__section-text">
                  Many individuals and businesses earn additional income by selling scrap metal to recycling centers.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="nonhazardous4__video-container">
            <video controls className="nonhazardous4__video">
              <source src="/assets/nh4.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Case Studies */}
          <div className="nonhazardous4__content-section">
            <h2 className="nonhazardous4__section-title">Case Studies and Statistics</h2>
            <div className="nonhazardous4__case-study">
              <h3 className="nonhazardous4__section-subtitle">Case Study: Sweden's Circular Economy Model</h3>
              <p className="nonhazardous4__section-text">
                Sweden recycles nearly 100% of its scrap metal, integrating recycling into its economy and reducing reliance on imported raw materials.
              </p>
            </div>
            <div className="nonhazardous4__statistic">
              <h3 className="nonhazardous4__section-subtitle">Statistic: Energy Savings</h3>
              <p className="nonhazardous4__section-text">
                Recycling one ton of aluminum saves 14,000 kWh of electricity, enough to power an average home for 13 years.
              </p>
            </div>
            <div className="nonhazardous4__example">
              <h3 className="nonhazardous4__section-subtitle">Example: U.S. Steel Industry</h3>
              <p className="nonhazardous4__section-text">
                More than 60% of new steel in the U.S. is made from recycled materials, showcasing the efficiency of the recycling process.
              </p>
            </div>
          </div>

          {/* Content Section - How to Support */}
          <div className="nonhazardous4__content-section">
            <h2 className="nonhazardous4__section-title">How Individuals and Businesses Can Support Metal Recycling</h2>
            <div className="nonhazardous4__recycling-tip">
              <h3 className="nonhazardous4__section-subtitle">1. Proper Sorting and Disposal</h3>
              <p className="nonhazardous4__section-text">
                Separate ferrous (iron-based) and non-ferrous metals for easier processing.
                Avoid contaminating scrap metal with non-recyclable materials such as plastic coatings or excessive rust.
              </p>
            </div>
            <div className="nonhazardous4__recycling-tip">
              <h3 className="nonhazardous4__section-subtitle">2. Utilizing Scrap Yards and Recycling Centers</h3>
              <p className="nonhazardous4__section-text">
                Locate nearby metal recycling facilities to drop off scrap metal responsibly.
                Businesses should establish recycling programs to ensure metal waste is collected and processed efficiently.
              </p>
            </div>
            <div className="nonhazardous4__recycling-tip">
              <h3 className="nonhazardous4__section-subtitle">3. Advocating for Sustainable Practices</h3>
              <p className="nonhazardous4__section-text">
                Support policies that promote recycling incentives and stricter regulations on metal waste disposal.
                Educate communities about the benefits of recycling and encourage participation in local programs.
              </p>
            </div>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="nonhazardous4__quote">
            Metal recycling is a key component of sustainable development, offering both environmental and economic advantages. By reducing landfill waste, conserving resources, and lowering emissions, recycling metals helps combat climate change and environmental degradation. Additionally, the economic impact of metal recycling—including job creation, cost savings, and market growth—makes it a vital industry for long-term sustainability. Through individual efforts, corporate responsibility, and supportive policies, metal recycling can continue to drive a cleaner, more efficient circular economy for future generations.
          </div>
        </div>

        {/* Sidebar */}
        <div className="nonhazardous4__sidebar">
          <div className="nonhazardous4__sidebar-section">
            <h3 className="nonhazardous4__sidebar-title">Sections</h3>
            <a href="#environment-section" className="nonhazardous4__sidebar-link">Environmental Benefits</a>
            <a href="#video-section" className="nonhazardous4__sidebar-link">Video</a>
            <a href="#conclusion-section" className="nonhazardous4__sidebar-link">Conclusion</a>
          </div>

          <div className="nonhazardous4__sidebar-section">
            <h3 className="nonhazardous4__sidebar-title">Written by</h3>
            <div className="nonhazardous4__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="nonhazardous4__author-image" />
              <div>
                <p className="nonhazardous4__author-name">HazWaste Admin</p>
                <p className="nonhazardous4__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="nonhazardous4__sidebar-section">
            <h3 className="nonhazardous4__sidebar-title">Contributors</h3>
            <div className="nonhazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous4__contributor-image" />
              <div>
                <p className="nonhazardous4__contributor-name">Jaylord Franz Baribar</p>
                <p className="nonhazardous4__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="nonhazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous4__contributor-image" />
              <div>
                <p className="nonhazardous4__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="nonhazardous4__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="nonhazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous4__contributor-image" />
              <div>
                <p className="nonhazardous4__contributor-name">Mark Ranier Maestre</p>
                <p className="nonhazardous4__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="nonhazardous4__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous4__contributor-image" />
              <div>
                <p className="nonhazardous4__contributor-name">Theodore Palma</p>
                <p className="nonhazardous4__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nonhazardous4;