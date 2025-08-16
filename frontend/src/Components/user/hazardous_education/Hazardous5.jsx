import React from 'react';
import { useNavigate } from 'react-router-dom';
import "../../css/hazardous_education/hazardous5.css";

const Hazardous5 = () => {
  const navigate = useNavigate();

  return (
    <div className="hazardous5">
      {/* Navigation */}
      <div className="hazardous5__nav">
        <div className="hazardous5__nav-buttons">
          <button 
            className="hazardous5__nav-button hazardous5__nav-button--prev" 
            onClick={() => navigate('/hazardous4')}
          >
            &#8592;
          </button>
          <button 
            className="hazardous5__nav-button hazardous5__nav-button--next" 
            onClick={() => navigate('/nonhazardous1')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hazardous5__hero">
        <div className="hazardous5__hero-content">
          <h1 className="hazardous5__hero-title">Toxic Trails</h1>
          <p className="hazardous5__hero-subtitle">
            The Environmental Impact of Automotive Fluids and How to Handle Them Safely
          </p>
          <div className="hazardous5__tags">
            <span className="hazardous5__tag">HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="hazardous5__content-container">
        <div className="hazardous5__main-content">
          <p className="hazardous5__intro-paragraph">
            <span className="hazardous5__intro-first-letter">A</span>utomobiles play a crucial role in modern transportation, but their maintenance comes with environmental costs. Automotive fluids, including motor oil, coolant, brake fluid, and transmission fluid, contain hazardous substances that can severely impact ecosystems if not disposed of properly. Improper disposal leads to soil contamination, water pollution, and harm to wildlife.
          </p>
          <p className="hazardous5__section-text">
            This article explores the environmental dangers of automotive fluids, best practices for their safe handling and disposal, and relevant regulations designed to mitigate their impact.
          </p>

          {/* Image */}
          <div className="hazardous5__image-container">
            <img src="/assets/h5.png" alt="Automotive fluids disposal" className="hazardous5__image" />
          </div>

          {/* Content Section - Environmental Issues */}
          <div id="issues-section" className="hazardous5__content-section">
            <h2 className="hazardous5__section-title">Environmental Issues Associated with Automotive Fluids</h2>
            <ol className="hazardous5__section-list hazardous5__section-list--ordered">
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Motor Oil Contamination</h3>
                <p className="hazardous5__section-text">
                  Used motor oil contains heavy metals and toxic chemicals such as lead, arsenic, and benzene.
                </p>
                <p className="hazardous5__section-text">
                  Just one gallon of used oil can contaminate one million gallons of water if improperly disposed of.
                </p>
                <p className="hazardous5__section-text">
                  Oil spills create a surface film on water bodies, blocking oxygen exchange and harming aquatic life.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Coolant (Antifreeze) Pollution</h3>
                <p className="hazardous5__section-text">
                  Coolant, often composed of ethylene glycol or propylene glycol, is highly toxic to animals and marine life.
                </p>
                <p className="hazardous5__section-text">
                  Spilled coolant attracts pets and wildlife due to its sweet taste, leading to fatal poisoning.
                </p>
                <p className="hazardous5__section-text">
                  Ingesting even two tablespoons of ethylene glycol can be lethal to small animals.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Brake Fluid and Transmission Fluid Contamination</h3>
                <p className="hazardous5__section-text">
                  Brake and transmission fluids contain hydrocarbons and toxic additives that persist in the environment.
                </p>
                <p className="hazardous5__section-text">
                  When leaked onto roads, these fluids are washed into storm drains, leading to water pollution.
                </p>
                <p className="hazardous5__section-text">
                  Exposure to contaminated water can cause organ damage in wildlife and disrupt aquatic ecosystems.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Windshield Washer Fluid Hazards</h3>
                <p className="hazardous5__section-text">
                  Many windshield washer fluids contain methanol, a highly toxic alcohol that can contaminate groundwater.
                </p>
                <p className="hazardous5__section-text">
                  Ingesting methanol is harmful to both humans and animals, leading to blindness and neurological damage.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Effects */}
          <div className="hazardous5__content-section">
            <h2 className="hazardous5__section-title">The Effects of Improper Disposal on Ecosystems</h2>
            <ol className="hazardous5__section-list hazardous5__section-list--ordered">
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Soil Contamination</h3>
                <p className="hazardous5__section-text">
                  Automotive fluids seep into the ground, degrading soil quality and killing essential microorganisms.
                </p>
                <p className="hazardous5__section-text">
                  Contaminated soil affects plant growth, reducing agricultural productivity.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Waterway Pollution</h3>
                <p className="hazardous5__section-text">
                  Runoff from roads and illegal dumping introduce hazardous chemicals into rivers, lakes, and oceans.
                </p>
                <p className="hazardous5__section-text">
                  Oil slicks and chemical pollutants reduce oxygen levels, leading to fish kills and ecosystem collapse.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Threats to Human Health</h3>
                <p className="hazardous5__section-text">
                  Contaminated groundwater affects drinking water supplies, leading to severe health issues such as cancer, liver damage, and neurological disorders.
                </p>
                <p className="hazardous5__section-text">
                  Workers handling automotive waste without proper precautions risk exposure to toxic fumes and skin absorption of hazardous chemicals.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="hazardous5__video-container">
            <video controls className="hazardous5__video">
              <source src="/assets/h5.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Best Practices */}
          <div className="hazardous5__content-section">
            <h2 className="hazardous5__section-title">Best Practices for Safe Handling and Disposal of Automotive Fluids</h2>
            <ol className="hazardous5__section-list hazardous5__section-list--ordered">
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Proper Collection and Storage</h3>
                <p className="hazardous5__section-text">
                  Use designated spill-proof containers to collect used fluids.
                </p>
                <p className="hazardous5__section-text">
                  Store automotive fluids in a cool, dry place away from heat sources to prevent fire hazards.
                </p>
                <p className="hazardous5__section-text">
                  Never mix different fluids, as this can create hazardous chemical reactions.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Recycling and Reuse</h3>
                <p className="hazardous5__section-text">
                  <strong>Used motor oil recycling:</strong> Many auto shops and recycling centers accept used motor oil for refining and reuse.
                </p>
                <p className="hazardous5__section-text">
                  <strong>Coolant recycling:</strong> Some facilities offer antifreeze recycling, reducing the need for new chemical production.
                </p>
                <p className="hazardous5__section-text">
                  <strong>Brake and transmission fluid disposal:</strong> Specialized waste management companies process these fluids safely.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Spill Prevention and Cleanup</h3>
                <p className="hazardous5__section-text">
                  Use absorbent materials like cat litter or sawdust to clean spills immediately.
                </p>
                <p className="hazardous5__section-text">
                  Dispose of contaminated absorbents in hazardous waste facilities.
                </p>
                <p className="hazardous5__section-text">
                  Maintain vehicles regularly to prevent leaks and fluid losses.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Designated Disposal Sites</h3>
                <p className="hazardous5__section-text">
                  Many local governments and auto parts stores provide drop-off points for hazardous automotive waste.
                </p>
                <p className="hazardous5__section-text">
                  Contact local waste management authorities to locate certified disposal centers.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Regulations */}
          <div className="hazardous5__content-section">
            <h2 className="hazardous5__section-title">Regulations and Guidelines for Automotive Fluid Disposal</h2>
            <ol className="hazardous5__section-list hazardous5__section-list--ordered">
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">United States Environmental Protection Agency (EPA) Regulations</h3>
                <p className="hazardous5__section-text">
                  The <strong>Resource Conservation and Recovery Act (RCRA)</strong> classifies used motor oil and other automotive fluids as hazardous waste.
                </p>
                <p className="hazardous5__section-text">
                  The <strong>Clean Water Act</strong> prohibits dumping automotive fluids into water sources.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">European Union (EU) Waste Management Directives</h3>
                <p className="hazardous5__section-text">
                  The <strong>Waste Framework Directive (2008/98/EC)</strong> mandates proper disposal and recycling of hazardous automotive waste.
                </p>
                <p className="hazardous5__section-text">
                  The <strong>End-of-Life Vehicles (ELV) Directive</strong> encourages vehicle manufacturers to design for recyclability.
                </p>
              </li>
              <li className="hazardous5__section-item">
                <h3 className="hazardous5__section-subtitle">Local and State Regulations</h3>
                <p className="hazardous5__section-text">
                  Many states and municipalities have additional restrictions on the disposal of automotive fluids.
                </p>
                <p className="hazardous5__section-text">
                  In California, the <strong>Department of Toxic Substances Control (DTSC)</strong> enforces strict regulations on hazardous waste disposal.
                </p>
              </li>
            </ol>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="hazardous5__quote">
            Automotive fluids, if not managed properly, pose significant environmental and health risks. Motor oil, coolant, brake fluid, and other substances contribute to soil degradation, water pollution, and harm to wildlife. By following best practices such as proper collection, recycling, and compliance with regulations, individuals and businesses can mitigate the negative impact of automotive waste. Governments and communities must work together to promote responsible disposal practices, ensuring a cleaner and safer environment for future generations.
          </div>
        </div>

        {/* Sidebar */}
        <div className="hazardous5__sidebar">
          <div className="hazardous5__sidebar-section">
            <h3 className="hazardous5__sidebar-title">Sections</h3>
            <a href="#issues-section" className="hazardous5__sidebar-link">Environmental Issues</a>
            <a href="#video-section" className="hazardous5__sidebar-link">Video</a>
            <a href="#conclusion-section" className="hazardous5__sidebar-link">Conclusion</a>
          </div>

          <div className="hazardous5__sidebar-section">
            <h3 className="hazardous5__sidebar-title">Written by</h3>
            <div className="hazardous5__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="hazardous5__author-image" />
              <div>
                <p className="hazardous5__author-name">HazWaste Admin</p>
                <p className="hazardous5__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="hazardous5__sidebar-section">
            <h3 className="hazardous5__sidebar-title">Contributors</h3>
            <div className="hazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous5__contributor-image" />
              <div>
                <p className="hazardous5__contributor-name">Jaylord Franz Baribar</p>
                <p className="hazardous5__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="hazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous5__contributor-image" />
              <div>
                <p className="hazardous5__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="hazardous5__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="hazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous5__contributor-image" />
              <div>
                <p className="hazardous5__contributor-name">Mark Ranier Maestre</p>
                <p className="hazardous5__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="hazardous5__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous5__contributor-image" />
              <div>
                <p className="hazardous5__contributor-name">Theodore Palma</p>
                <p className="hazardous5__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazardous5;