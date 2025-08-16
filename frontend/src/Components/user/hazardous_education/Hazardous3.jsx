import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../../css/hazardous_education/hazardous3.css";

const Hazardous3 = () => {
  const navigate = useNavigate();

  return (
    <div className="hazardous3">
      {/* Navigation */}
      <div className="hazardous3__nav">
        <div className="hazardous3__nav-buttons">
          <button 
            className="hazardous3__nav-button hazardous3__nav-button--prev" 
            onClick={() => navigate('/hazardous2')}
          >
            &#8592;
          </button>
          <button 
            className="hazardous3__nav-button hazardous3__nav-button--next" 
            onClick={() => navigate('/hazardous4')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hazardous3__hero">
        <div className="hazardous3__hero-content">
          <h1 className="hazardous3__hero-title">Hidden Dangers</h1>
          <p className="hazardous3__hero-subtitle">
            How to Safely Dispose of Household Chemicals Without Harming the Environment
          </p>
          <div className="hazardous3__tags">
            <span className="hazardous3__tag">HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="hazardous3__content-container">
        <div className="hazardous3__main-content">
          <p className="hazardous3__intro-paragraph">
            <span className="hazardous3__intro-first-letter">H</span>ousehold chemicals are an essential part of daily life, from cleaning products to automotive fluids. However, improper disposal of these substances can pose serious risks to human health, wildlife, and the environment. Understanding how to safely dispose of household chemicals is crucial in preventing pollution and protecting natural resources.
          </p>
          <p className="hazardous3__section-text">
            This article explores the types of hazardous household chemicals, proper disposal methods, the consequences of improper disposal, and available regulations and resources.
          </p>

          {/* Image */}
          <div className="hazardous3__image-container">
            <img src="/assets/h3.png" alt="Household chemicals" className="hazardous3__image" />
          </div>

          {/* Content Section - Types */}
          <div id="types-section" className="hazardous3__content-section">
            <h2 className="hazardous3__section-title">Types of Household Chemicals That Pose Environmental Risks</h2>
            <ol className="hazardous3__section-list hazardous3__section-list--ordered">
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Cleaning Products</h3>
                <p className="hazardous3__section-text">
                  Contain ammonia, bleach, and phosphates that can contaminate waterways.
                </p>
                <p className="hazardous3__section-text">
                  Many are corrosive or reactive, causing chemical burns or toxic fumes.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Pesticides and Herbicides</h3>
                <p className="hazardous3__section-text">
                  Toxic to humans, pets, and beneficial insects like bees.
                </p>
                <p className="hazardous3__section-text">
                  Can leach into soil and groundwater, causing long-term ecological damage.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Paints, Solvents, and Thinners</h3>
                <p className="hazardous3__section-text">
                  Contain volatile organic compounds (VOCs) that contribute to air pollution.
                </p>
                <p className="hazardous3__section-text">
                  Improper disposal can lead to soil and water contamination.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Batteries</h3>
                <p className="hazardous3__section-text">
                  Lead-acid, lithium-ion, and alkaline batteries can release toxic metals.
                </p>
                <p className="hazardous3__section-text">
                  Battery acid can corrode infrastructure and harm wildlife.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Automotive Fluids (Oil, Antifreeze, Brake Fluid)</h3>
                <p className="hazardous3__section-text">
                  Oil spills harm aquatic ecosystems by creating an impenetrable layer over water surfaces.
                </p>
                <p className="hazardous3__section-text">
                  Antifreeze is highly toxic to animals and humans.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Pharmaceuticals and Personal Care Products</h3>
                <p className="hazardous3__section-text">
                  Flushing medications introduces endocrine-disrupting chemicals into water supplies.
                </p>
                <p className="hazardous3__section-text">
                  Overuse of antibacterial soaps can contribute to antibiotic resistance.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Disposal Methods */}
          <div className="hazardous3__content-section">
            <h2 className="hazardous3__section-title">Recommended Disposal Methods</h2>
            <ol className="hazardous3__section-list hazardous3__section-list--ordered">
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Use Hazardous Waste Collection Sites</h3>
                <p className="hazardous3__section-text">
                  Many municipalities have drop-off locations for hazardous waste.
                </p>
                <p className="hazardous3__section-text">
                  Local environmental agencies provide information on collection schedules.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Recycle or Reuse When Possible</h3>
                <p className="hazardous3__section-text">
                  Paint donation programs accept unused paints.
                </p>
                <p className="hazardous3__section-text">
                  Used motor oil and batteries can be taken to automotive stores for recycling.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Neutralization and Safe Storage</h3>
                <p className="hazardous3__section-text">
                  Mixing certain chemicals with absorbents like kitty litter can make them safer for disposal.
                </p>
                <p className="hazardous3__section-text">
                  Always store chemicals in original containers with clear labels.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Follow Manufacturer Guidelines</h3>
                <p className="hazardous3__section-text">
                  Many product labels include disposal instructions.
                </p>
                <p className="hazardous3__section-text">
                  Contact manufacturers for eco-friendly disposal options.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Avoid Flushing or Dumping into Drains</h3>
                <p className="hazardous3__section-text">
                  Wastewater treatment plants are not equipped to filter hazardous chemicals.
                </p>
                <p className="hazardous3__section-text">
                  Some states impose fines for illegal chemical disposal.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Consequences */}
          <div className="hazardous3__content-section">
            <h2 className="hazardous3__section-title">Consequences of Improper Disposal</h2>
            <ol className="hazardous3__section-list hazardous3__section-list--ordered">
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Environmental Damage</h3>
                <p className="hazardous3__section-text">
                  Groundwater contamination affects drinking water supplies.
                </p>
                <p className="hazardous3__section-text">
                  Chemicals can accumulate in ecosystems, leading to bioaccumulation and toxicity in wildlife.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Human Health Risks</h3>
                <p className="hazardous3__section-text">
                  Exposure to toxic fumes and contaminated water can cause respiratory illnesses, skin irritation, and poisoning.
                </p>
                <p className="hazardous3__section-text">
                  Long-term exposure to certain chemicals has been linked to cancer and neurological disorders.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <h3 className="hazardous3__section-subtitle">Legal and Financial Repercussions</h3>
                <p className="hazardous3__section-text">
                  Violations of environmental laws can result in heavy fines or legal action.
                </p>
                <p className="hazardous3__section-text">
                  Cleanup costs for contaminated sites can be extensive.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Statistics */}
          <div className="hazardous3__content-section">
            <h2 className="hazardous3__section-title">Relevant Statistics and Case Studies</h2>
            <ol className="hazardous3__section-list hazardous3__section-list--ordered">
              <li className="hazardous3__section-item">
                <p className="hazardous3__section-text">
                  According to the U.S. Environmental Protection Agency (EPA), household hazardous waste contributes to approximately 1.6 million tons of waste annually.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <p className="hazardous3__section-text">
                  A 2014 case study in Michigan found that improper pesticide disposal led to contamination of a local river, resulting in mass fish deaths and a costly cleanup effort.
                </p>
              </li>
              <li className="hazardous3__section-item">
                <p className="hazardous3__section-text">
                  The World Health Organization (WHO) estimates that exposure to hazardous chemicals is responsible for 1.6 million deaths worldwide each year.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="hazardous3__video-container">
            <video controls className="hazardous3__video">
              <source src="/assets/h3.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="hazardous3__quote">
            Proper disposal of household chemicals is vital for environmental sustainability and public health. By utilizing local hazardous waste programs, recycling, and following safe disposal guidelines, individuals can significantly reduce pollution and hazardous exposure. Governments and organizations continue to provide resources, but community awareness and responsible consumer behavior play a crucial role in minimizing environmental hazards. By making informed choices, we can collectively contribute to a cleaner and safer planet.
          </div>
        </div>

        {/* Sidebar */}
        <div className="hazardous3__sidebar">
          <div className="hazardous3__sidebar-section">
            <h3 className="hazardous3__sidebar-title">Sections</h3>
            <a href="#types-section" className="hazardous3__sidebar-link">Chemical Types</a>
            <a href="#video-section" className="hazardous3__sidebar-link">Video</a>
            <a href="#conclusion-section" className="hazardous3__sidebar-link">Conclusion</a>
          </div>

          <div className="hazardous3__sidebar-section">
            <h3 className="hazardous3__sidebar-title">Written by</h3>
            <div className="hazardous3__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="hazardous3__author-image" />
              <div>
                <p className="hazardous3__author-name">HazWaste Admin</p>
                <p className="hazardous3__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="hazardous3__sidebar-section">
            <h3 className="hazardous3__sidebar-title">Contributors</h3>
            <div className="hazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous3__contributor-image" />
              <div>
                <p className="hazardous3__contributor-name">Jaylord Franz Baribar</p>
                <p className="hazardous3__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="hazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous3__contributor-image" />
              <div>
                <p className="hazardous3__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="hazardous3__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="hazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous3__contributor-image" />
              <div>
                <p className="hazardous3__contributor-name">Mark Ranier Maestre</p>
                <p className="hazardous3__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="hazardous3__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous3__contributor-image" />
              <div>
                <p className="hazardous3__contributor-name">Theodore Palma</p>
                <p className="hazardous3__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazardous3;