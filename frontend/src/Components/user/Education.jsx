import React, { useState, useEffect } from 'react';
import { Grid, List, Search, Trash2, Info, Droplet, Recycle, Thermometer, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Education = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();
  const educationItems = [
    {
      id: 1,
      title: "Household Chemicals",
      description: "Common household chemicals like bleach, ammonia, and pesticides are considered hazardous waste and require special disposal.",
      detailedDescription: "Household chemicals contain substances that can be harmful to human health and the environment if not disposed of properly. These include cleaning products, disinfectants, and other chemical solutions that may be corrosive, toxic, flammable, or reactive. Improper disposal can lead to water contamination, soil pollution, and harm to wildlife. Many communities have specific collection days or facilities for these materials.",
      image: "/assets/edu1.png",
      category: "hazardous",
      path: "/hazardous1",
      icon: <Droplet size={20} />,
      tips: ["Never mix cleaning products", "Use child-resistant caps", "Keep in original containers", "Store in cool, dry places"],
      additionalInfo: {
        disposalMethods: [
          "Check for local household hazardous waste collection events",
          "Use community drop-off locations",
          "Contact your waste management provider for special pickup"
        ],
        environmentalImpact: "Improper disposal can contaminate water supplies and harm aquatic life",
        regulations: "Regulated under the Resource Conservation and Recovery Act (RCRA)"
      }
    },
    {
      id: 2,
      title: "Electronic Waste",
      description: "Old computers, phones, and batteries contain toxic materials that can harm the environment if not properly recycled.",
      detailedDescription: "Electronic waste (e-waste) is one of the fastest-growing waste streams globally. Devices contain valuable materials like gold, silver, and copper, but also hazardous substances like lead, mercury, and cadmium. When improperly disposed in landfills, these toxins can leach into groundwater. Proper recycling recovers valuable materials while safely handling hazardous components. Many manufacturers and retailers now offer take-back programs.",
      image: "/assets/edu2.png",
      category: "hazardous",
      path: "/hazardous2",
      icon: <Trash2 size={20} />,
      tips: ["Remove batteries before disposal", "Use certified e-waste recyclers", "Delete personal data", "Consider donating working electronics"],
      additionalInfo: {
        disposalMethods: [
          "Find certified e-waste recyclers through the EPA website",
          "Use manufacturer take-back programs",
          "Check for municipal e-waste collection events"
        ],
        environmentalImpact: "Recycling 1 million laptops saves energy equivalent to electricity for 3,500 homes annually",
        regulations: "Some states have mandatory e-waste recycling laws"
      }
    },
    {
      id: 3,
      title: "Medical Waste",
      description: "Expired medications, sharps, and other medical waste require specialized disposal methods to prevent environmental contamination.",
      detailedDescription: "Medical waste includes expired or unused medications, needles, syringes (sharps), and other medical supplies. These items can be dangerous if they enter the water supply or are accidentally ingested. Pharmaceuticals flushed down drains can disrupt aquatic ecosystems. Many pharmacies and hospitals now offer take-back programs for safe disposal of medications and sharps containers for needles.",
      image: "/assets/edu3.png",
      category: "hazardous",
      path: "/hazardous3",
      icon: <Thermometer size={20} />,
      tips: ["Use sharps containers", "Don't flush medications", "Check for take-back programs", "Keep out of reach of children"],
      additionalInfo: {
        disposalMethods: [
          "Participate in National Prescription Drug Take Back Day events",
          "Use authorized collection kiosks at pharmacies",
          "Mail-back programs for sharps"
        ],
        environmentalImpact: "Traces of pharmaceuticals have been found in 80% of US waterways",
        regulations: "Controlled Substances Act regulates some medication disposal"
      }
    },
    {
      id: 4,
      title: "Automotive Fluids",
      description: "Used motor oil, antifreeze, and brake fluid are hazardous materials that should never be poured down drains or thrown in regular trash.",
      detailedDescription: "Automotive fluids contain chemicals that are extremely harmful to the environment. Just one gallon of used oil can contaminate 1 million gallons of water. These fluids also contain heavy metals and toxic compounds that persist in the environment. Many auto parts stores and service stations accept used fluids for recycling. Proper disposal prevents groundwater contamination and allows for recycling of valuable materials.",
      image: "/assets/edu4.png",
      category: "hazardous",
      path: "/hazardous4",
      icon: <Droplet size={20} />,
      tips: ["Use funnels to avoid spills", "Store in original containers", "Take to auto parts stores for recycling", "Keep away from heat sources"],
      additionalInfo: {
        disposalMethods: [
          "Most auto parts stores accept used motor oil and batteries",
          "Municipal hazardous waste facilities",
          "Some service stations offer recycling"
        ],
        environmentalImpact: "Used motor oil contains arsenic, lead, and other heavy metals",
        regulations: "EPA regulates used oil under 40 CFR Part 279"
      }
    },
    {
      id: 5,
      title: "Paint Products",
      description: "Oil-based paints, thinners, and strippers contain chemicals that can contaminate soil and water sources if improperly disposed.",
      detailedDescription: "Paint products fall into two categories: water-based (latex) and oil-based. While latex paint is less hazardous, oil-based paints and related products are considered hazardous waste. These contain volatile organic compounds (VOCs) and other chemicals that can contaminate soil and groundwater. Many communities have paint recycling programs that can reprocess unused paint. Never pour paint down drains or into storm sewers.",
      image: "/assets/edu5.png",
      category: "hazardous",
      path: "/hazardous5",
      icon: <Droplet size={20} />,
      tips: ["Air dry empty cans", "Check for community paint swaps", "Mix with cat litter if disposing", "Store in cool, dry places"],
      additionalInfo: {
        disposalMethods: [
          "PaintCare programs in many states",
          "Hazardous waste collection events",
          "Donate usable paint to community organizations"
        ],
        environmentalImpact: "VOCs contribute to ground-level ozone and smog formation",
        regulations: "Some states have extended producer responsibility laws for paint"
      }
    },
    {
      id: 6,
      title: "Compostable Materials",
      description: "Food scraps, yard waste, and other organic materials can be composted to create nutrient-rich soil instead of sending to landfills.",
      detailedDescription: "Composting organic waste reduces methane emissions from landfills and creates valuable soil amendments. About 30% of household waste is compostable. Proper composting requires a balance of 'greens' (nitrogen-rich materials like food scraps) and 'browns' (carbon-rich materials like dry leaves). The process creates humus that improves soil structure, moisture retention, and nutrient content. Many municipalities now offer curbside compost collection.",
      image: "/assets/edu6.png",
      category: "non-hazardous",
      path: "/nonhazardous1",
      icon: <Recycle size={20} />,
      tips: ["Balance greens and browns", "Keep moist but not wet", "Turn regularly", "Avoid meat and dairy"],
      additionalInfo: {
        disposalMethods: [
          "Backyard composting systems",
          "Municipal composting programs",
          "Vermiculture (worm composting)"
        ],
        environmentalImpact: "Composting can reduce landfill methane emissions by 50-90%",
        regulations: "Some cities have mandatory organic waste recycling"
      }
    },
    {
      id: 7,
      title: "Recyclable Paper",
      description: "Paper products like newspapers, cardboard, and office paper can be recycled multiple times to reduce waste and save resources.",
      detailedDescription: "Paper recycling conserves trees, water, and energy. Each ton of recycled paper saves 17 trees and 7,000 gallons of water. The recycling process breaks down paper fibers to create new products. Different paper types have different recycling processes - corrugated cardboard is most valuable, while paper with coatings or laminations may not be recyclable. Proper sorting ensures paper can be effectively recycled.",
      image: "/assets/edu7.png",
      category: "non-hazardous",
      path: "/nonhazardous2",
      icon: <Recycle size={20} />,
      tips: ["Remove plastic tape and staples", "Keep dry", "Flatten cardboard boxes", "Shred sensitive documents"],
      additionalInfo: {
        disposalMethods: [
          "Curbside recycling programs",
          "Drop-off recycling centers",
          "Office paper collection services"
        ],
        environmentalImpact: "Recycling one ton of paper saves enough energy to power a home for 6 months",
        regulations: "Many states have paper recycling goals"
      }
    },
    {
      id: 8,
      title: "Plastic Recycling",
      description: "Different types of plastics require different recycling processes. Learn how to identify and sort plastic waste correctly.",
      detailedDescription: "Plastics are categorized by resin codes (1-7) which indicate their chemical composition and recyclability. PET (1) and HDPE (2) are most commonly recycled. Plastics can only be downcycled into lower quality products, unlike glass or metal which can be recycled indefinitely. Contamination from food residue or mixing types can render entire batches unrecyclable. Understanding local recycling capabilities is key as not all plastics are recyclable everywhere.",
      image: "/assets/edu8.png",
      category: "non-hazardous",
      path: "/nonhazardous3",
      icon: <Recycle size={20} />,
      tips: ["Check the recycling number", "Rinse containers", "Remove lids if different material", "No plastic bags in regular recycling"],
      additionalInfo: {
        disposalMethods: [
          "Curbside recycling for accepted types",
          "Special collection for plastic bags at grocery stores",
          "Mail-back programs for hard-to-recycle plastics"
        ],
        environmentalImpact: "Only 9% of all plastic ever produced has been recycled",
        regulations: "Some states have plastic bag bans or fees"
      }
    },
    {
      id: 9,
      title: "Glass Disposal",
      description: "Glass containers can be recycled indefinitely without loss of quality, making them an excellent candidate for recycling programs.",
      detailedDescription: "Glass is 100% recyclable and can be melted and remanufactured endlessly without quality degradation. Recycling glass reduces energy use by 30% compared to making new glass. Different colored glass (clear, green, brown) must often be separated as they contain different additives. Broken glass can be recycled but may require special handling. Glass that ends up in landfills never decomposes, taking up space indefinitely.",
      image: "/assets/edu9.png",
      category: "non-hazardous",
      path: "nonhazardous4",
      icon: <Recycle size={20} />,
      tips: ["Rinse containers", "Remove lids and corks", "Separate by color if required", "Wrap broken glass before disposal"],
      additionalInfo: {
        disposalMethods: [
          "Single-stream recycling programs",
          "Bottle deposit return systems in some states",
          "Drop-off centers for colored glass"
        ],
        environmentalImpact: "Recycling one glass bottle saves enough energy to power a computer for 25 minutes",
        regulations: "10 states have container deposit laws"
      }
    },
    {
      id: 10,
      title: "Metal Recycling",
      description: "Aluminum cans, steel containers, and other metal items can be recycled to conserve energy and reduce mining of raw materials.",
      detailedDescription: "Metals are among the most valuable recyclable materials. Aluminum can be recycled indefinitely using just 5% of the energy required for primary production. Steel recycling saves 74% of the energy needed to make new steel. Recycling metals reduces the need for destructive mining operations. Even small amounts of contamination can affect the quality of recycled metal, so proper cleaning and sorting is important.",
      image: "/assets/edu10.png",
      category: "non-hazardous",
      path: "nonhazardous5",
      icon: <Recycle size={20} />,
      tips: ["Rinse containers", "Remove paper labels when possible", "Crush cans to save space", "Sort by metal type if required"],
      additionalInfo: {
        disposalMethods: [
          "Curbside recycling programs",
          "Scrap metal yards for larger quantities",
          "Bottle bill redemption centers"
        ],
        environmentalImpact: "Recycling one aluminum can saves enough energy to run a TV for 3 hours",
        regulations: "Metal recycling is regulated under the Scrap Metal Recycling Act"
      }
    }
  ];
  
  useEffect(() => {
    let filtered = educationItems;
    
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }
    
    setFilteredItems(filtered);
  }, [searchQuery, activeCategory]);
  
  useEffect(() => {
    setFilteredItems(educationItems);
  }, []);
  
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const toggleViewMode = (mode) => {
    setViewMode(mode);
  };
  
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };
  
  const navigateToEducation = (path) => {
    navigate(path);
  };
  
  const openDetailModal = (item) => {
    setSelectedItem(item);
    setIsDetailOpen(true);
  };
  
  const closeDetailModal = () => {
    setIsDetailOpen(false);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  // Interactive quiz functionality
  const [quizOpen, setQuizOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  
  const quizQuestions = [
    {
      question: "Which of these items is considered hazardous waste?",
      options: ["Newspaper", "Cardboard box", "Used motor oil", "Plastic bottle"],
      answer: 2
    },
    {
      question: "What should you do with expired medications?",
      options: ["Flush down toilet", "Throw in regular trash", "Take to a drug take-back program", "Bury in backyard"],
      answer: 2
    },
    {
      question: "Which material can be recycled indefinitely without loss of quality?",
      options: ["Plastic", "Paper", "Glass", "Styrofoam"],
      answer: 2
    }
  ];
  
  const handleAnswerSelect = (answerIndex) => {
    if (answerIndex === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
    
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
    }
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setQuizCompleted(false);
    setQuizOpen(false);
  };
  
  // Styles
  const styles = {
    mainContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem 1rem',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: '#f9fafb',
      minHeight: '100vh'
    },
    headerSection: {
      textAlign: 'center',
      marginBottom: '2.5rem',
      position: 'relative'
    },
    mainTitle: {
      fontSize: '2.5rem',
      background: 'linear-gradient(90deg, #2c3e50, #3498db)',
      backgroundClip: 'text',
      WebkitBackgroundClip: 'text',
      color: 'transparent',
      marginBottom: '0.5rem',
      fontWeight: '700',
      letterSpacing: '0.5px'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#64748b',
      maxWidth: '700px',
      margin: '0 auto',
      lineHeight: '1.6'
    },
    actionsRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '2rem'
    },
    quizButton: {
      background: 'linear-gradient(90deg, #9333ea, #6366f1)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transition: 'all 0.2s ease'
    },
    controlsSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      gap: '1rem'
    },
    searchContainer: {
      display: 'flex',
      alignItems: 'center',
      background: 'white',
      borderRadius: '12px',
      padding: '0.5rem 1rem',
      flexGrow: '1',
      maxWidth: '500px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0'
    },
    searchInput: {
      border: 'none',
      background: 'transparent',
      padding: '0.75rem',
      width: '100%',
      fontSize: '1rem',
      outline: 'none',
      color: '#334155'
    },
    viewToggleContainer: {
      display: 'flex',
      gap: '0.5rem',
      background: 'white',
      padding: '0.5rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      border: '1px solid #e2e8f0'
    },
    viewToggleBtn: {
      background: 'none',
      border: 'none',
      padding: '0.75rem',
      cursor: 'pointer',
      borderRadius: '8px',
      color: '#64748b',
      transition: 'all 0.2s ease'
    },
    activeView: {
      background: '#3b82f6',
      color: 'white'
    },
    categoryFilter: {
      display: 'flex',
      gap: '0.75rem',
      marginBottom: '2rem',
      flexWrap: 'wrap'
    },
    categoryBtn: {
      padding: '0.75rem 1.75rem',
      border: 'none',
      background: 'white',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '0.95rem',
      fontWeight: '500',
      transition: 'all 0.2s ease',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      color: '#334155',
      border: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    activeCategory: {
      background: 'linear-gradient(90deg, #3b82f6, #2dd4bf)',
      color: 'white',
      boxShadow: '0 6px 12px rgba(59, 130, 246, 0.2)',
      border: 'none'
    },
    hazardousCategory: {
      borderLeft: '3px solid #ef4444'
    },
    nonHazardousCategory: {
      borderLeft: '3px solid #10b981'
    },
    itemsContainer: {
      display: 'grid',
      gap: '1.5rem'
    },
    gridView: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
    },
    listView: {
      gridTemplateColumns: '1fr'
    },
    card: {
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      background: 'white',
      border: '1px solid #e2e8f0'
    },
    cardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 15px 30px rgba(0,0,0,0.1)'
    },
    cardImageContainer: {
      position: 'relative'
    },
    cardImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    cardBadge: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      padding: '0.5rem 1rem',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      color: 'white',
      textTransform: 'capitalize',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    hazardousBadge: {
      background: 'linear-gradient(90deg, #ef4444, #f97316)'
    },
    nonHazardousBadge: {
      background: 'linear-gradient(90deg, #10b981, #14b8a6)'
    },
    cardContent: {
      padding: '1.5rem'
    },
    listCardContent: {
      padding: '1.75rem',
      display: 'flex',
      gap: '2rem',
      alignItems: 'center'
    },
    listCardImage: {
      width: '180px',
      borderRadius: '12px',
      overflow: 'hidden',
      flexShrink: 0
    },
    listCardTextContent: {
      flex: 1
    },
    cardTitle: {
      fontSize: '1.35rem',
      marginBottom: '0.75rem',
      color: '#1e293b',
      fontWeight: '600'
    },
    cardDescription: {
      color: '#64748b',
      marginBottom: '1.5rem',
      lineHeight: '1.6',
      fontSize: '1rem'
    },
    cardButtonsContainer: {
      display: 'flex',
      gap: '0.75rem'
    },
    cardButton: {
      background: '#3b82f6',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '500',
      transition: 'background 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      boxShadow: '0 4px 6px rgba(59, 130, 246, 0.25)'
    },
    secondaryButton: {
      background: 'white',
      color: '#3b82f6',
      border: '1px solid #3b82f6'
    },
    buttonHover: {
      background: '#2563eb'
    },
    secondaryButtonHover: {
      background: '#f8fafc'
    },
    noResults: {
      textAlign: 'center',
      padding: '4rem',
      gridColumn: '1 / -1',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
    },
    noResultsTitle: {
      fontSize: '1.5rem',
      color: '#1e293b',
      marginBottom: '0.75rem'
    },
    noResultsText: {
      color: '#64748b'
    },
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '1.5rem'
    },
    modalContent: {
      background: 'white',
      borderRadius: '16px',
      maxWidth: '800px',
      width: '100%',
      maxHeight: '90vh',
      overflow: 'auto',
      boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)'
    },
    modalHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.5rem',
      borderBottom: '1px solid #e2e8f0'
    },
    modalTitle: {
      fontSize: '1.5rem',
      color: '#1e293b',
      fontWeight: '600'
    },
    modalCloseButton: {
      background: 'none',
      border: 'none',
      color: '#64748b',
      fontSize: '1.5rem',
      cursor: 'pointer'
    },
    modalBody: {
      padding: '1.5rem'
    },
    modalImageContainer: {
      borderRadius: '12px',
      overflow: 'hidden',
      marginBottom: '1.5rem'
    },
    modalDescription: {
      color: '#64748b',
      lineHeight: '1.8',
      marginBottom: '1.5rem',
      fontSize: '1.1rem'
    },
    tipsSection: {
      background: '#f8fafc',
      padding: '1.5rem',
      borderRadius: '12px',
      marginBottom: '1.5rem'
    },
    tipsTitle: {
      fontSize: '1.2rem',
      color: '#1e293b',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    tipsList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    tipItem: {
      padding: '0.75rem 0',
      borderBottom: '1px dashed #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      color: '#334155'
    },
    modalFooter: {
      padding: '1.5rem',
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '1rem',
      borderTop: '1px solid #e2e8f0'
    },
    quizContainer: {
      background: 'white',
      borderRadius: '16px',
      padding: '2rem',
      maxWidth: '650px',
      boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)'
    },
    quizTitle: {
      fontSize: '1.5rem',
      color: '#1e293b',
      marginBottom: '1.5rem',
      textAlign: 'center'
    },
    quizProgress: {
      width: '100%',
      height: '8px',
      background: '#e2e8f0',
      borderRadius: '4px',
      marginBottom: '2rem',
      overflow: 'hidden'
    },
    quizProgressInner: {
      height: '100%',
      background: 'linear-gradient(90deg, #3b82f6, #2dd4bf)',
      transition: 'width 0.3s ease'
    },
    quizQuestion: {
      fontSize: '1.2rem',
      color: '#334155',
      marginBottom: '1.5rem',
      textAlign: 'center'
    },
    quizOptions: {
      display: 'grid',
      gap: '1rem',
      marginBottom: '2rem'
    },
    quizOption: {
      padding: '1rem',
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      color: '#334155'
    },
    quizOptionHover: {
      background: '#f1f5f9',
      borderColor: '#cbd5e1'
    },
    quizResult: {
      textAlign: 'center'
    },
    quizScore: {
      fontSize: '2rem',
      color: '#1e293b',
      marginBottom: '1rem'
    },
    quizMessage: {
      color: '#64748b',
      marginBottom: '2rem'
    }
  };

  return (
    <div style={styles.mainContainer}>
      <div style={styles.headerSection}>
        <h1 style={styles.mainTitle}>Waste Education Center</h1>
        <p style={styles.subtitle}>
          Discover the proper disposal methods for different types of waste. 
          Our educational resources help you make environmentally responsible choices.
        </p>
        <div style={styles.actionsRow}>
          <div></div>
          <button 
            style={styles.quizButton}
            onClick={() => setQuizOpen(true)}
          >
            <Info size={18} />
            Test Your Knowledge
          </button>
        </div>
      </div>
      
      <div style={styles.controlsSection}>
        <div style={styles.searchContainer}>
          <Search size={18} color="#64748b" />
          <input 
            type="text" 
            style={styles.searchInput} 
            placeholder="Search waste disposal methods..." 
            value={searchQuery} 
            onChange={handleSearchChange}
          />
        </div>
        
        <div style={styles.viewToggleContainer}>
          <button 
            style={{
              ...styles.viewToggleBtn,
              ...(viewMode === 'grid' ? styles.activeView : {})
            }} 
            onClick={() => toggleViewMode('grid')}
            aria-label="Grid view"
          >
            <Grid size={20} />
          </button>
          <button 
            style={{
              ...styles.viewToggleBtn,
              ...(viewMode === 'list' ? styles.activeView : {})
            }} 
            onClick={() => toggleViewMode('list')}
            aria-label="List view"
          >
            <List size={20} />
          </button>
        </div>
      </div>
      
      <div style={styles.categoryFilter}>
        <button 
          style={{
            ...styles.categoryBtn,
            ...(activeCategory === 'all' ? styles.activeCategory : {})
          }}
          onClick={() => handleCategoryChange('all')}
        >
          All Categories
        </button>
        <button 
          style={{
            ...styles.categoryBtn,
            ...(activeCategory === 'hazardous' ? styles.activeCategory : {}),
            ...(activeCategory !== 'hazardous' ? styles.hazardousCategory : {})
          }}
          onClick={() => handleCategoryChange('hazardous')}
        >
          <Trash2 size={18} /> Hazardous
        </button>
        <button 
          style={{
            ...styles.categoryBtn,
            ...(activeCategory === 'non-hazardous' ? styles.activeCategory : {}),
            ...(activeCategory !== 'non-hazardous' ? styles.nonHazardousCategory : {})
          }}
          onClick={() => handleCategoryChange('non-hazardous')}
        >
          <Recycle size={18} /> Non-Hazardous
        </button>
      </div>
      
      <AnimatePresence>
        <motion.div 
          style={{
            ...styles.itemsContainer,
            ...(viewMode === 'grid' ? styles.gridView : styles.listView)
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <motion.div 
                key={item.id} 
                style={styles.card}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                  boxShadow: '0 15px 30px rgba(0,0,0,0.1)'
                }}
              >
                {viewMode === 'grid' ? (
                  <>
                    <div style={styles.cardImageContainer}>
                      <img src={item.image} alt={item.title} style={styles.cardImage} />
                      <span style={{
                        ...styles.cardBadge,
                        ...(item.category === 'hazardous' 
                          ? styles.hazardousBadge 
                          : styles.nonHazardousBadge)
                      }}>
                        {item.icon}
                        {item.category.replace('-', ' ')}
                      </span>
                    </div>
                    <div style={styles.cardContent}>
                      <h3 style={styles.cardTitle}>{item.title}</h3>
                      <p style={styles.cardDescription}>{item.description}</p>
                      <div style={styles.cardButtonsContainer}>
                        <button 
                          style={styles.cardButton}
                          onClick={() => navigateToEducation(item.path)}
                        >
                          Learn More
                          <ChevronRight size={16} />
                        </button>
                        <button 
                          style={{
                            ...styles.cardButton,
                            ...styles.secondaryButton
                          }}
                          onClick={() => openDetailModal(item)}
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div style={styles.listCardContent}>
                    <div style={styles.listCardImage}>
                      <img src={item.image} alt={item.title} style={styles.cardImage} />
                    </div>
                    <div style={styles.listCardTextContent}>
                      <h3 style={styles.cardTitle}>
                        {item.title}
                        <span style={{
                          ...styles.cardBadge,
                          position: 'static',
                          display: 'inline-flex',
                          marginLeft: '1rem',
                          padding: '0.25rem 0.75rem',
                          ...(item.category === 'hazardous' 
                            ? styles.hazardousBadge 
                            : styles.nonHazardousBadge)
                        }}>
                          {item.icon}
                          {item.category.replace('-', ' ')}
                        </span>
                      </h3>
                      <p style={styles.cardDescription}>{item.description}</p>
                      <div style={styles.cardButtonsContainer}>
                        <button 
                          style={styles.cardButton}
                          onClick={() => navigateToEducation(item.path)}
                        >
                          Learn More
                          <ChevronRight size={16} />
                        </button>
                        <button 
                          style={{
                            ...styles.cardButton,
                            ...styles.secondaryButton
                          }}
                          onClick={() => openDetailModal(item)}
                        >
                          Quick View
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div 
              style={styles.noResults}
              variants={itemVariants}
            >
              <h3 style={styles.noResultsTitle}>No matching items found</h3>
              <p style={styles.noResultsText}>Try adjusting your search query or category filter</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      
      {/* Detail Modal */}
      {isDetailOpen && selectedItem && (
        <div style={styles.modalOverlay} onClick={closeDetailModal}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>{selectedItem.title}</h3>
              <button style={styles.modalCloseButton} onClick={closeDetailModal}>×</button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.modalImageContainer}>
                <img src={selectedItem.image} alt={selectedItem.title} style={{ width: '100%', height: 'auto' }} />
              </div>
              <p style={styles.modalDescription}>{selectedItem.description}</p>
              
              <div style={styles.tipsSection}>
                <h4 style={styles.tipsTitle}>
                  <Info size={18} />
                  Quick Tips for {selectedItem.title}
                </h4>
                <ul style={styles.tipsList}>
                  {selectedItem.tips.map((tip, index) => (
                    <li key={index} style={styles.tipItem}>
                      <ChevronRight size={16} color="#3b82f6" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button 
                style={{
                  ...styles.cardButton,
                  ...styles.secondaryButton
                }}
                onClick={closeDetailModal}
              >
                Close
              </button>
              <button 
                style={styles.cardButton}
                onClick={() => {
                  closeDetailModal();
                  navigateToEducation(selectedItem.path);
                }}
              >
                Learn More
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Quiz Modal */}
      {quizOpen && (
        <div style={styles.modalOverlay} onClick={() => !quizCompleted && setQuizOpen(false)}>
          <div style={styles.quizContainer} onClick={e => e.stopPropagation()}>
            {!quizCompleted ? (
              <>
                <h3 style={styles.quizTitle}>Test Your Waste Management Knowledge</h3>
                <div style={styles.quizProgress}>
                  <div 
                    style={{
                      ...styles.quizProgressInner,
                      width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`
                    }}
                  ></div>
                </div>
                <p style={styles.quizQuestion}>
                  <strong>Question {currentQuestion + 1}:</strong> {quizQuestions[currentQuestion].question}
                </p>
                <div style={styles.quizOptions}>
                  {quizQuestions[currentQuestion].options.map((option, index) => (
                    <motion.div
                      key={index}
                      style={styles.quizOption}
                      whileHover={{ 
                        scale: 1.02,
                        background: styles.quizOptionHover.background,
                        borderColor: styles.quizOptionHover.borderColor
                      }}
                      onClick={() => handleAnswerSelect(index)}
                    >
                      {option}
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div style={styles.quizResult}>
                <h3 style={styles.quizScore}>
                  Your Score: {score}/{quizQuestions.length}
                </h3>
                <p style={styles.quizMessage}>
                  {score === quizQuestions.length 
                    ? 'Excellent! You\'re a waste management expert!' 
                    : score > quizQuestions.length / 2 
                      ? 'Good job! You\'re on your way to becoming a waste management expert.' 
                      : 'Keep learning! Explore our resources to learn more about proper waste management.'}
                </p>
                <button 
                  style={styles.cardButton}
                  onClick={resetQuiz}
                >
                  Take Quiz Again
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Education;