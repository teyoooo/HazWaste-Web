import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import "../../css/hazardous_education/hazardous1.css";

const Hazardous1 = () => {
  const navigate = useNavigate(); 

  return (
    <div className="hazardous1">
      {/* Navigation */}
      <div className="hazardous1__nav">
        <div className="hazardous1__nav-buttons">
          <button 
            className="hazardous1__nav-button hazardous1__nav-button--prev" 
            onClick={() => navigate('/education')}
          >
            &#8592;
          </button>
          <button 
            className="hazardous1__nav-button hazardous1__nav-button--next" 
            onClick={() => navigate('/hazardous2')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hazardous1__hero">
        <div className="hazardous1__hero-content">
          <h1 className="hazardous1__hero-title">Beyond the Bin</h1>
          <p className="hazardous1__hero-subtitle">
            The Critical Role of Proper Medical Waste Disposal in Public Health
          </p>
          <div className="hazardous1__tags">
            <span className="hazardous1__tag">HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="hazardous1__content-container">
        <div className="hazardous1__main-content">
          <p className="hazardous1__intro-paragraph">
            <span className="hazardous1__intro-first-letter">M</span>edical waste disposal is a crucial yet often overlooked aspect of healthcare management. Hospitals, clinics, laboratories, and pharmaceutical facilities generate vast amounts of waste daily, some of which pose serious risks to public health and the environment if not handled properly.
          </p>
          <p className="hazardous1__section-text">
            This article explores the importance of proper medical waste disposal, its impact on public health and the environment, regulatory frameworks, best practices, and case studies highlighting the significance of effective waste management.
          </p>

          {/* Image */}
          <div className="hazardous1__image-container">
            <img src="/assets/h1.png" alt="Medical waste disposal" className="hazardous1__image" />
          </div>

          {/* Content Section - Impact */}
          <div id="impact-section" className="hazardous1__content-section">
            <h2 className="hazardous1__section-title">The Impact of Improper Medical Waste Disposal on Public Health</h2>
            <ol className="hazardous1__section-list hazardous1__section-list--ordered">
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Infectious Disease Transmission</h3>
                <p className="hazardous1__section-text">
                  Improperly disposed of medical waste, such as used needles and blood-soaked materials, can spread diseases like HIV, hepatitis B, and tuberculosis.
                </p>
                <p className="hazardous1__section-text">
                  Scavengers and waste pickers in low-income countries often come into contact with hazardous materials, increasing their risk of infection.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Antimicrobial Resistance (AMR)</h3>
                <p className="hazardous1__section-text">
                  Uncontrolled disposal of antibiotics and pharmaceutical waste contributes to the rise of antimicrobial resistance, making bacterial infections harder to treat.
                </p>
                <p className="hazardous1__section-text">
                  A 2021 WHO report found that 700,000 deaths occur annually due to drug-resistant infections, and improper medical waste management exacerbates the problem.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Harm to Healthcare Workers</h3>
                <p className="hazardous1__section-text">
                  Inadequate waste disposal practices expose healthcare workers to biohazards, increasing the risk of occupational infections.
                </p>
                <p className="hazardous1__section-text">
                  The WHO estimates that 2 million needlestick injuries occur among healthcare workers each year, largely due to improper sharps disposal.
                </p>
              </li>
            </ol>
          </div>

          {/* Video Section */}
          <div id="video-section" className="hazardous1__video-container">
            <video controls className="hazardous1__video">
              <source src="/assets/h1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Environment */}
          <div className="hazardous1__content-section">
            <h2 className="hazardous1__section-title">Environmental Consequences of Poor Medical Waste Management</h2>
            <ol className="hazardous1__section-list hazardous1__section-list--ordered">
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Soil and Water Contamination</h3>
                <p className="hazardous1__section-text">
                  Dumping untreated medical waste in landfills allows hazardous chemicals and pathogens to seep into groundwater, contaminating drinking water sources.
                </p>
                <p className="hazardous1__section-text">
                  Heavy metals from disposed medical equipment, such as mercury from thermometers, can accumulate in the food chain.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Air Pollution from Incineration</h3>
                <p className="hazardous1__section-text">
                  While incineration is a common disposal method, burning medical waste improperly releases harmful dioxins and furans, known carcinogens that contribute to respiratory diseases.
                </p>
                <p className="hazardous1__section-text">
                  Countries without strict emission controls face increased air pollution and public health risks.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Harm to Wildlife</h3>
                <p className="hazardous1__section-text">
                  Animals that come into contact with medical waste may suffer poisoning, infections, or entanglement in hazardous materials.
                </p>
                <p className="hazardous1__section-text">
                  Studies have found traces of pharmaceutical drugs in aquatic ecosystems, affecting fish reproduction and biodiversity.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Regulations */}
          <div className="hazardous1__content-section">
            <h2 className="hazardous1__section-title">The Importance of Adhering to Regulations</h2>
            <ol className="hazardous1__section-list hazardous1__section-list--ordered">
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">International Guidelines</h3>
                <p className="hazardous1__section-text">
                  The World Health Organization (WHO) and the United Nations Environment Programme (UNEP) provide global recommendations on safe medical waste disposal.
                </p>
                <p className="hazardous1__section-text">
                  The Basel Convention regulates transboundary movement of hazardous waste to prevent illegal dumping.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">National Regulations</h3>
                <p className="hazardous1__section-text">
                  The U.S. Environmental Protection Agency (EPA) and the Occupational Safety and Health Administration (OSHA) mandate strict guidelines for medical waste disposal in healthcare settings.
                </p>
                <p className="hazardous1__section-text">
                  The European Union's Waste Framework Directive requires proper segregation and treatment of medical waste to minimize environmental impact.
                </p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Legal and Financial Repercussions</h3>
                <p className="hazardous1__section-text">
                  Healthcare facilities failing to comply with medical waste regulations may face hefty fines and reputational damage.
                </p>
                <p className="hazardous1__section-text">
                  In 2018, a hospital in India was fined $10,000 for illegal dumping of biohazardous waste, causing public outrage and legal action.
                </p>
              </li>
            </ol>
          </div>

          {/* Content Section - Best Practices */}
          <div className="hazardous1__content-section">
            <h2 className="hazardous1__section-title">Best Practices for Medical Waste Management</h2>
            <ol className="hazardous1__section-list hazardous1__section-list--ordered">
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Proper Segregation at the Source</h3>
                <p className="hazardous1__section-text">Use color-coded bins for different types of waste:</p>
                <ul className="hazardous1__section-list hazardous1__section-list--unordered">
                  <li className="hazardous1__section-item"><strong>Red:</strong> Infectious waste (e.g., used gloves, bandages)</li>
                  <li className="hazardous1__section-item"><strong>Yellow:</strong> Sharps (e.g., needles, scalpels)</li>
                  <li className="hazardous1__section-item"><strong>Blue:</strong> Pharmaceutical waste (e.g., expired drugs)</li>
                  <li className="hazardous1__section-item"><strong>Black:</strong> General waste (e.g., packaging, paper)</li>
                </ul>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Safe Storage and Transportation</h3>
                <p className="hazardous1__section-text">Store hazardous waste in leak-proof, puncture-resistant containers before transport.</p>
                <p className="hazardous1__section-text">Train personnel to follow safe handling protocols to minimize exposure risks.</p>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Sustainable Disposal Methods</h3>
                <ul className="hazardous1__section-list hazardous1__section-list--unordered">
                  <li className="hazardous1__section-item"><strong>Autoclaving:</strong> Uses steam sterilization to neutralize pathogens in infectious waste.</li>
                  <li className="hazardous1__section-item"><strong>Chemical Disinfection:</strong> Treats liquid waste and used medical instruments to prevent contamination.</li>
                  <li className="hazardous1__section-item"><strong>Plasma Gasification:</strong> An emerging technology that converts medical waste into usable energy with minimal emissions.</li>
                </ul>
              </li>
              <li className="hazardous1__section-item">
                <h3 className="hazardous1__section-subtitle">Staff Training and Public Awareness</h3>
                <p className="hazardous1__section-text">Conduct regular training sessions for healthcare workers on proper waste handling techniques.</p>
                <p className="hazardous1__section-text">Educate communities on the dangers of scavenging medical waste and promote safe disposal initiatives.</p>
              </li>
            </ol>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="hazardous1__quote">
            Proper medical waste disposal is not just a regulatory obligation but a public health imperative. Poor waste management contributes to disease outbreaks, environmental pollution, and legal challenges. By adopting best practices such as proper segregation, sustainable disposal methods, and strict regulatory compliance, healthcare facilities can mitigate risks and protect both human health and the environment. Governments, healthcare providers, and communities must collaborate to implement safer and more sustainable waste management strategies. The future of public health depends on what happens beyond the bin.
          </div>
        </div>

        {/* Sidebar */}
        <div className="hazardous1__sidebar">
          <div className="hazardous1__sidebar-section">
            <h3 className="hazardous1__sidebar-title">Sections</h3>
            <a href="#impact-section" className="hazardous1__sidebar-link">Health Impact</a>
            <a href="#video-section" className="hazardous1__sidebar-link">Video</a>
            <a href="#conclusion-section" className="hazardous1__sidebar-link">Conclusion</a>
          </div>

          <div className="hazardous1__sidebar-section">
            <h3 className="hazardous1__sidebar-title">Written by</h3>
            <div className="hazardous1__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="hazardous1__author-image" />
              <div>
                <p className="hazardous1__author-name">HazWaste Admin</p>
                <p className="hazardous1__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="hazardous1__sidebar-section">
            <h3 className="hazardous1__sidebar-title">Contributors</h3>
            <div className="hazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous1__contributor-image" />
              <div>
                <p className="hazardous1__contributor-name">Jaylord Franz Baribar</p>
                <p className="hazardous1__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="hazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous1__contributor-image" />
              <div>
                <p className="hazardous1__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="hazardous1__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="hazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous1__contributor-image" />
              <div>
                <p className="hazardous1__contributor-name">Mark Ranier Maestre</p>
                <p className="hazardous1__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="hazardous1__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="hazardous1__contributor-image" />
              <div>
                <p className="hazardous1__contributor-name">Theodore Palma</p>
                <p className="hazardous1__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazardous1;