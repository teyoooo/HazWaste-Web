import React, { useEffect, useState } from 'react';
import '../../css/nonhazardous_education/nonhazardous2.css';
import { useNavigate } from 'react-router-dom';

const Nonhazardous2 = () => {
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
    <div className="nonhazardous2">
      {/* Navigation */}
      <div className="nonhazardous2__nav">
        <div className="nonhazardous2__nav-buttons">
          <button 
            className="nonhazardous2__nav-button nonhazardous2__nav-button--prev" 
            onClick={() => navigate('/nonhazardous1')}
          >
            &#8592;
          </button>
          <button 
            className="nonhazardous2__nav-button nonhazardous2__nav-button--next" 
            onClick={() => navigate('/nonhazardous3')}
          >
            &#8594;
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="nonhazardous2__hero">
        <div className="nonhazardous2__hero-content">
          <h1 className="nonhazardous2__hero-title">Compostable Materials</h1>
          <p className="nonhazardous2__hero-subtitle">
            Turning Trash into Treasure – The Power of Composting for a Greener Planet
          </p>
          <div className="nonhazardous2__tags">
            <span className="nonhazardous2__tag">NON-HAZARDOUS</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="nonhazardous2__content-container">
        <div className="nonhazardous2__main-content">
          <p className="nonhazardous2__intro-paragraph">
            <span className="nonhazardous2__intro-first-letter">I</span>n a world where waste management is a growing concern, composting has emerged as an effective and sustainable solution for reducing landfill waste and enriching soil health. Composting transforms organic waste into nutrient-rich compost, a natural fertilizer that benefits the environment and supports plant growth.
          </p>
          <p className="nonhazardous2__section-text">
            This article explores compostable materials, the environmental advantages of composting, and practical ways individuals and communities can adopt this eco-friendly practice.
          </p>

          {/* Image */}
          <div className="nonhazardous2__image-container">
            <img src="/assets/nh2.png" alt="Person working on laptop" className="nonhazardous2__image" />
          </div>

          {/* Content Section - Compostable Materials */}
          <div id="materials-section" className="nonhazardous2__content-section">
            <h2 className="nonhazardous2__section-title">What Are Compostable Materials?</h2>
            <p className="nonhazardous2__section-text">
              Compostable materials are organic waste items that break down naturally and turn into nutrient-rich compost. These materials fall into two categories:
            </p>

            <h3 className="nonhazardous2__section-subtitle">Green Materials (Nitrogen-Rich)</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Fruit and vegetable scraps</li>
              <li className="nonhazardous2__section-item">Coffee grounds and tea leaves</li>
              <li className="nonhazardous2__section-item">Grass clippings and plant trimmings</li>
              <li className="nonhazardous2__section-item">Eggshells</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Brown Materials (Carbon-Rich)</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Dry leaves and twigs</li>
              <li className="nonhazardous2__section-item">Shredded newspaper and cardboard</li>
              <li className="nonhazardous2__section-item">Sawdust and untreated wood chips</li>
              <li className="nonhazardous2__section-item">Straw and hay</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Materials to Avoid</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Meat, dairy, and oily food scraps (attract pests and produce odor)</li>
              <li className="nonhazardous2__section-item">Treated wood and synthetic materials (contain chemicals that harm compost quality)</li>
              <li className="nonhazardous2__section-item">Pet waste and diseased plants (may introduce pathogens)</li>
            </ul>
          </div>

          {/* Content Section - Benefits */}
          <div className="nonhazardous2__content-section">
            <h2 className="nonhazardous2__section-title">Environmental Benefits of Composting</h2>

            <h3 className="nonhazardous2__section-subtitle">Reduces Landfill Waste</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Organic waste makes up about 30% of landfill waste in the U.S., according to the EPA.</li>
              <li className="nonhazardous2__section-item">Composting diverts this waste from landfills, reducing methane emissions that contribute to climate change.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Improves Soil Health</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Compost enhances soil structure, increasing its ability to retain moisture and nutrients.</li>
              <li className="nonhazardous2__section-item">It naturally suppresses plant diseases and pests, reducing the need for chemical fertilizers and pesticides.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Lowers Carbon Footprint</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Composting helps sequester carbon in the soil, preventing excess CO₂ from entering the atmosphere.</li>
              <li className="nonhazardous2__section-item">Reduces greenhouse gas emissions from organic waste decomposition in landfills.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Conserves Water</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Soils enriched with compost retain more water, reducing the need for irrigation.</li>
              <li className="nonhazardous2__section-item">Prevents soil erosion and enhances drought resistance.</li>
            </ul>
          </div>

          {/* Video Section */}
          <div id="video-section" className="nonhazardous2__video-container">
            <video controls className="nonhazardous2__video">
              <source src="/assets/nh2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Content Section - Practical Tips */}
          <div className="nonhazardous2__content-section">
            <h2 className="nonhazardous2__section-title">Practical Tips for Effective Composting</h2>

            <h3 className="nonhazardous2__section-subtitle">For Individuals:</h3>

            <h4 className="nonhazardous2__section-subtitle">Start a Backyard Compost Pile</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Choose a well-ventilated area with good drainage.</li>
              <li className="nonhazardous2__section-item">Layer green and brown materials to maintain the right carbon-to-nitrogen ratio.</li>
              <li className="nonhazardous2__section-item">Turn the pile regularly to speed up decomposition.</li>
            </ul>

            <h4 className="nonhazardous2__section-subtitle">Use a Compost Bin</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Great for small spaces or urban homes.</li>
              <li className="nonhazardous2__section-item">Keep it moist but not too wet to avoid foul odors.</li>
            </ul>

            <h4 className="nonhazardous2__section-subtitle">Try Vermicomposting</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Uses worms to break down food waste efficiently.</li>
              <li className="nonhazardous2__section-item">Ideal for indoor composting in apartments or small homes.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">For Communities:</h3>

            <h4 className="nonhazardous2__section-subtitle">Establish Local Composting Programs</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Cities can create municipal composting sites to process food and yard waste.</li>
              <li className="nonhazardous2__section-item">Schools and businesses can implement composting initiatives to reduce waste generation.</li>
            </ul>

            <h4 className="nonhazardous2__section-subtitle">Promote Education and Awareness</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Workshops and community events can teach residents the benefits of composting.</li>
              <li className="nonhazardous2__section-item">Local governments can offer incentives like free compost bins or tax benefits.</li>
            </ul>

            <h4 className="nonhazardous2__section-subtitle">Encourage Collaboration with Farmers and Gardeners</h4>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Partnering with local farms can provide them with quality compost while reducing food waste.</li>
              <li className="nonhazardous2__section-item">Community gardens can benefit from shared composting efforts.</li>
            </ul>
          </div>

          {/* Content Section - Impact */}
          <div className="nonhazardous2__content-section">
            <h2 className="nonhazardous2__section-title">The Impact of Composting: Statistics and Case Studies</h2>

            <h3 className="nonhazardous2__section-subtitle">San Francisco's Zero Waste Goal</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">San Francisco has one of the most successful composting programs in the U.S., diverting over 80% of its waste from landfills.</li>
              <li className="nonhazardous2__section-item">The city's composting initiative has significantly reduced landfill methane emissions and enhanced urban green spaces.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Composting in Schools</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">Studies show that school composting programs reduce food waste by up to 50% while teaching students about sustainability.</li>
            </ul>

            <h3 className="nonhazardous2__section-subtitle">Global Composting Efforts</h3>
            <ul className="nonhazardous2__section-list nonhazardous2__section-list--unordered">
              <li className="nonhazardous2__section-item">In the EU, composting is a key component of waste management, with over 40% of biodegradable waste being composted or anaerobically digested.</li>
            </ul>
          </div>

          {/* Quote Section */}
          <div id="conclusion-section" className="nonhazardous2__quote">
            Composting is a simple yet powerful way to reduce waste, improve soil health, and combat climate change. Whether at home, in schools, or on a community-wide scale, adopting composting practices can lead to a greener and more sustainable future. By turning trash into treasure, we not only minimize environmental harm but also contribute to a healthier planet for future generations. It's time to embrace the power of composting and transform waste into a valuable resource.
          </div>
        </div>

        {/* Sidebar */}
        <div className="nonhazardous2__sidebar">
          <div className="nonhazardous2__sidebar-section">
            <h3 className="nonhazardous2__sidebar-title">Sections</h3>
            <a href="#materials-section" className="nonhazardous2__sidebar-link">Compostable Materials</a>
            <a href="#video-section" className="nonhazardous2__sidebar-link">Video</a>
            <a href="#conclusion-section" className="nonhazardous2__sidebar-link">Conclusion</a>
          </div>

          <div className="nonhazardous2__sidebar-section">
            <h3 className="nonhazardous2__sidebar-title">Written by</h3>
            <div className="nonhazardous2__author-info">
              <img src="/assets/about-icon.png" alt="Author" className="nonhazardous2__author-image" />
              <div>
                <p className="nonhazardous2__author-name">HazWaste Admin</p>
                <p className="nonhazardous2__author-role">Developer</p>
              </div>
            </div>
          </div>

          <div className="nonhazardous2__sidebar-section">
            <h3 className="nonhazardous2__sidebar-title">Contributors</h3>
            <div className="nonhazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous2__contributor-image" />
              <div>
                <p className="nonhazardous2__contributor-name">Jaylord Franz Baribar</p>
                <p className="nonhazardous2__contributor-role">Frontend Developer/Documentation Head</p>
              </div>
            </div>
            <div className="nonhazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous2__contributor-image" />
              <div>
                <p className="nonhazardous2__contributor-name">Kristel Kaye Cabalbag</p>
                <p className="nonhazardous2__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
            <div className="nonhazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous2__contributor-image" />
              <div>
                <p className="nonhazardous2__contributor-name">Mark Ranier Maestre</p>
                <p className="nonhazardous2__contributor-role">Full Stack Developer</p>
              </div>
            </div>
            <div className="nonhazardous2__contributor-info">
              <img src="/assets/about-icon.png" alt="Contributor" className="nonhazardous2__contributor-image" />
              <div>
                <p className="nonhazardous2__contributor-name">Theodore Palma</p>
                <p className="nonhazardous2__contributor-role">UI Designer/Assistant Documentation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nonhazardous2;