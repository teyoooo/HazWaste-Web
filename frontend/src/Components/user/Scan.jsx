// // // import React, { useState, useEffect } from "react";
// // // import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw } from "lucide-react";
// // // import { useNavigate } from "react-router-dom"; // Import useNavigate
// // // import "../css/Scan.css";

// // // const Scan = () => {
// // //   const [file, setFile] = useState(null);
// // //   const [result, setResult] = useState(null);
// // //   const [loading, setLoading] = useState(false);
// // //   const [userEmail, setUserEmail] = useState("");
// // //   const [feedback, setFeedback] = useState("");
// // //   const [location, setLocation] = useState("");
// // //   const [isRecyclable, setIsRecyclable] = useState(null);
  

// // //   const [fetchingUser, setFetchingUser] = useState(false);
// // //   const [fetchingLocation, setFetchingLocation] = useState(false);
// // //   const [reportSubmitting, setReportSubmitting] = useState(false);
// // //   const [notification, setNotification] = useState({ show: false, message: "", type: "" });

// // //   const navigate = useNavigate(); // Initialize useNavigate

// // //   useEffect(() => {
// // //     const fetchUserEmail = async () => {
// // //       setFetchingUser(true);
// // //       try {
// // //         const token = localStorage.getItem("token");
// // //         if (!token) {
// // //           showNotification("No token found. Please log in.", "error");
// // //           setFetchingUser(false);
// // //           return;
// // //         }

// // //         const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
// // //           method: "GET",
// // //           headers: {
// // //             Authorization: `Bearer ${token}`,
// // //           },
// // //         });

// // //         if (!response.ok) {
// // //           throw new Error("Failed to fetch user details");
// // //         }

// // //         const data = await response.json();
// // //         setUserEmail(data.email);
// // //         showNotification("User profile loaded successfully", "success");
// // //       } catch (error) {
// // //         console.error("Error fetching user email:", error);
// // //         showNotification("Error loading user profile", "error");
// // //       } finally {
// // //         setFetchingUser(false);
// // //       }
// // //     };

// // //     fetchUserEmail();
// // //   }, []);

// // //   useEffect(() => {
// // //     if ("geolocation" in navigator) {
// // //       setFetchingLocation(true);
// // //       navigator.geolocation.getCurrentPosition(async (position) => {
// // //         const { latitude, longitude } = position.coords;
// // //         try {
// // //           const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
// // //           const data = await res.json();
// // //           setLocation(data.display_name);
// // //           showNotification("Location detected", "success");
// // //         } catch (error) {
// // //           console.error("Error fetching location:", error);
// // //           showNotification("Could not detect location", "error");
// // //         } finally {
// // //           setFetchingLocation(false);
// // //         }
// // //       }, (error) => {
// // //         console.error("Error getting position:", error);
// // //         showNotification("Location access denied", "error");
// // //         setFetchingLocation(false);
// // //       });
// // //     } else {
// // //       showNotification("Geolocation is not supported by your browser", "error");
// // //     }
// // //   }, []);

// // //   const showNotification = (message, type = "info") => {
// // //     setNotification({ show: true, message, type });
// // //     setTimeout(() => {
// // //       setNotification({ show: false, message: "", type: "" });
// // //     }, 3000);
// // //   };

// // //   const handleFileChange = (event) => {
// // //     const selectedFile = event.target.files[0];
// // //     if (selectedFile) {
// // //       setFile(selectedFile);
// // //       showNotification("Image uploaded successfully", "success");
// // //     }
// // //   };

// // //   const clearImage = () => {
// // //     setFile(null);
// // //     setResult(null);
// // //     setFeedback("");
// // //     showNotification("Image and results cleared", "info");
// // //   };

// // //   const handleSubmit = async (event) => {
// // //     event.preventDefault();
// // //     if (!file) {
// // //       showNotification("Please upload an image", "error");
// // //       return;
// // //     }
// // //     setLoading(true);
// // //     const formData = new FormData();
// // //     formData.append("file", file);

// // //     try {
// // //       const response = await fetch("http://127.0.0.1:5000/predict", {
// // //         method: "POST",
// // //         body: formData,
// // //       });
// // //       const data = await response.json();
// // //       setResult(data);

// // //       // Determine recyclability based on the detected class
// // //       const detectedClass = data.class.toLowerCase();
// // //       if (detectedClass.includes("organic")) {
// // //         setIsRecyclable("Recyclable (Compostable)");
// // //       } else if (detectedClass.includes("non_hazardous")) {
// // //         setIsRecyclable("Recyclable");
// // //       } else if (detectedClass.includes("hazardous")) {
// // //         setIsRecyclable("Non-Recyclable");
// // //       } else {
// // //         setIsRecyclable("Non-Recyclable");
// // //       }

// // //       showNotification("Analysis completed successfully", "success");
// // //     } catch (error) {
// // //       console.error("Error:", error);
// // //       showNotification("Failed to analyze image", "error");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleReport = async () => {
// // //     if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
// // //       showNotification("Please fill in all required fields", "error");
// // //       return;
// // //     }
  
// // //     setReportSubmitting(true);
// // //     const formData = new FormData();
// // //     formData.append("image", file);
// // //     formData.append("detectedClass", result.class);
// // //     formData.append("confidence", result.confidence);
// // //     formData.append("recyclability", isRecyclable);
// // //     formData.append("userFeedback", feedback);
// // //     formData.append("userEmail", userEmail);
// // //     formData.append("location", location);
  
// // //     try {
// // //       const response = await fetch("http://localhost:4000/api/reports", {
// // //         method: "POST",
// // //         body: formData,
// // //       });
  
// // //       if (response.ok) {
// // //         showNotification("Report submitted successfully!", "success");
// // //         setTimeout(() => window.location.reload(), 2000);
// // //       } else {
// // //         const errorData = await response.json();
// // //         showNotification(`Failed to submit report: ${errorData.error}`, "error");
// // //       }
// // //     } catch (error) {
// // //       console.error("Error:", error);
// // //       showNotification("An error occurred while submitting the report", "error");
// // //     } finally {
// // //       setReportSubmitting(false);
// // //     }
// // //   };

// // //   // Get disposal instructions based on the detected waste type
// // //   const getDisposalInstructions = (detectedClass) => {
// // //     const lowerCaseClass = detectedClass.toLowerCase();
// // //     if (lowerCaseClass.includes("organic")) {
// // //       return "This item is organic and compostable. Please dispose of it in a compost bin or use it for composting.";
// // //     } else if (lowerCaseClass.includes("non_hazardous")) {
// // //       return "This item is non-hazardous and recyclable. Please place it in the designated recycling bin.";
// // //     } else if (lowerCaseClass.includes("hazardous")) {
// // //       return "This item is hazardous and requires special disposal. Please take it to a hazardous waste collection facility.";
// // //     } else {
// // //       return "This item is non-recyclable. Please dispose of it in the general waste bin.";
// // //     }
// // //   };

// // //   // Function to handle YOLO button click
// // //   const handleYoloClick = () => {
// // //     navigate("/Detect"); // Navigate to /Detect route
// // //   };

// // //   return (
// // //     <div className="scan-container">
// // //       {notification.show && (
// // //         <div className={`notification ${notification.type}`}>
// // //           {notification.type === "success" && <Check size={18} />}
// // //           {notification.type === "error" && <AlertCircle size={18} />}
// // //           {notification.message}
// // //         </div>
// // //       )}

// // //       <div className="header-section">
// // //         <h1 className="scan-title">Waste Scanner</h1>
// // //         <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
// // //         <div className="user-section">
// // //           {fetchingUser ? (
// // //             <div className="loading-indicator">
// // //               <Loader size={16} className="spinner" />
// // //               <span>Loading user profile...</span>
// // //             </div>
// // //           ) : userEmail ? (
// // //             <div className="user-info">
// // //               <span className="user-label">User:</span>
// // //               <span className="user-email">{userEmail}</span>
// // //             </div>
// // //           ) : (
// // //             <p className="user-email error">Not logged in</p>
// // //           )}
          
// // //           {fetchingLocation ? (
// // //             <div className="loading-indicator">
// // //               <Loader size={16} className="spinner" />
// // //               <span>Detecting location...</span>
// // //             </div>
// // //           ) : location ? (
// // //             <div className="location-info">
// // //               <span className="location-label">Location:</span>
// // //               <span className="location-value">{location}</span>
// // //             </div>
// // //           ) : null}
// // //         </div>
// // //       </div>

// // //       <div className="main-content">
// // //         <div className="upload-section">
// // //           <div className={`scan-box ${file ? 'has-image' : ''}`}>
// // //             {file ? (
// // //               <div className="image-container">
// // //                 <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
// // //                 <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
// // //                   <Trash2 size={20} />
// // //                 </button>
// // //               </div>
// // //             ) : (
// // //               <div className="placeholder">
// // //                 <UploadCloud size={64} />
// // //                 <p className="placeholder-text">Upload a waste item image for analysis</p>
// // //               </div>
// // //             )}
// // //           </div>

// // //           <div className="upload-controls">
// // //             <label className="upload-btn">
// // //               <UploadCloud size={22} /> 
// // //               <span>Upload Image</span>
// // //               <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
// // //             </label>
            
// // //             <button 
// // //               className={`scan-btn ${loading ? 'loading' : ''}`} 
// // //               onClick={handleSubmit} 
// // //               disabled={loading || !file}
// // //             >
// // //               {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
// // //               <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
// // //             </button>

// // //             {/* YOLO Button */}
// // //             <button 
// // //               className="yolo-btn" 
// // //               onClick={handleYoloClick}
// // //             >
// // //               <span>YOLO</span>
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {result && (
// // //           <div className="result-section">
// // //             <div className="result-header">
// // //               <h2>Analysis Results</h2>
// // //               <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
// // //                 {isRecyclable}
// // //               </div>
// // //             </div>
            
// // //             <div className="result-card">
// // //               <div className="result-item">
// // //                 <span className="result-label">Detected Item:</span>
// // //                 <span className="result-value highlight">{result.class}</span>
// // //               </div>
              
// // //               <div className="result-item">
// // //                 <span className="result-label">Accuracy:</span>
// // //                 <div className="confidence-wrapper">
// // //                   <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
// // //                   <div className="confidence-bar">
// // //                     <div 
// // //                       className="confidence-level" 
// // //                       style={{ width: `${result.confidence * 100}%` }}
// // //                     ></div>
// // //                   </div>
// // //                 </div>
// // //               </div>
              
// // //               <div className="disposal-instructions">
// // //                 <h3>Disposal Instructions</h3>
// // //                 <p>{getDisposalInstructions(result.class)}</p>
// // //               </div>
// // //             </div>
            
// // //             <div className="feedback-section">
// // //               <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
// // //               <textarea 
// // //                 id="feedback"
// // //                 placeholder="Share your feedback about this prediction or report incorrect results..." 
// // //                 value={feedback} 
// // //                 onChange={(e) => setFeedback(e.target.value)} 
// // //                 className="feedback-input"
// // //               />
              
// // //               <button 
// // //                 className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
// // //                 onClick={handleReport}
// // //                 disabled={reportSubmitting || !feedback}
// // //               >
// // //                 {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
// // //                 <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
// // //               </button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Scan;




// // // import React, { useState, useEffect } from "react";
// // // import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw } from "lucide-react";
// // // import { useNavigate } from "react-router-dom";
// // // import "../css/Scan.css";

// // // const Scan = () => {
// // //   const [file, setFile] = useState(null);
// // //   const [result, setResult] = useState(null);
// // //   const [loading, setLoading] = useState(false);
// // //   const [userEmail, setUserEmail] = useState("");
// // //   const [feedback, setFeedback] = useState("");
// // //   const [location, setLocation] = useState("");
// // //   const [isRecyclable, setIsRecyclable] = useState(null);
// // //   const [fetchingUser, setFetchingUser] = useState(false);
// // //   const [fetchingLocation, setFetchingLocation] = useState(false);
// // //   const [reportSubmitting, setReportSubmitting] = useState(false);
// // //   const [notification, setNotification] = useState({ show: false, message: "", type: "" });

// // //   const navigate = useNavigate();

// // //   useEffect(() => {
// // //     const fetchUserEmail = async () => {
// // //       setFetchingUser(true);
// // //       try {
// // //         const token = localStorage.getItem("token");
// // //         if (!token) {
// // //           showNotification("No token found. Please log in.", "error");
// // //           setFetchingUser(false);
// // //           return;
// // //         }

// // //         const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
// // //           method: "GET",
// // //           headers: {
// // //             Authorization: `Bearer ${token}`,
// // //           },
// // //         });

// // //         if (!response.ok) throw new Error("Failed to fetch user details");
// // //         const data = await response.json();
// // //         setUserEmail(data.email);
// // //         showNotification("User profile loaded successfully", "success");
// // //       } catch (error) {
// // //         console.error("Error fetching user email:", error);
// // //         showNotification("Error loading user profile", "error");
// // //       } finally {
// // //         setFetchingUser(false);
// // //       }
// // //     };

// // //     fetchUserEmail();
// // //   }, []);

// // //   useEffect(() => {
// // //     if ("geolocation" in navigator) {
// // //       setFetchingLocation(true);
// // //       navigator.geolocation.getCurrentPosition(async (position) => {
// // //         const { latitude, longitude } = position.coords;
// // //         try {
// // //           const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
// // //           const data = await res.json();
// // //           setLocation(data.display_name);
// // //           showNotification("Location detected", "success");
// // //         } catch (error) {
// // //           console.error("Error fetching location:", error);
// // //           showNotification("Could not detect location", "error");
// // //         } finally {
// // //           setFetchingLocation(false);
// // //         }
// // //       }, (error) => {
// // //         console.error("Error getting position:", error);
// // //         showNotification("Location access denied", "error");
// // //         setFetchingLocation(false);
// // //       });
// // //     } else {
// // //       showNotification("Geolocation is not supported by your browser", "error");
// // //     }
// // //   }, []);

// // //   const showNotification = (message, type = "info") => {
// // //     setNotification({ show: true, message, type });
// // //     setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
// // //   };

// // //   const handleFileChange = (event) => {
// // //     const selectedFile = event.target.files[0];
// // //     if (selectedFile) {
// // //       setFile(selectedFile);
// // //       showNotification("Image uploaded successfully", "success");
// // //     }
// // //   };

// // //   const clearImage = () => {
// // //     setFile(null);
// // //     setResult(null);
// // //     setFeedback("");
// // //     showNotification("Image and results cleared", "info");
// // //   };

// // //   const handleSubmit = async (event) => {
// // //     event.preventDefault();
// // //     if (!file) {
// // //       showNotification("Please upload an image", "error");
// // //       return;
// // //     }
// // //     setLoading(true);
// // //     const formData = new FormData();
// // //     formData.append("file", file);

// // //     try {
// // //       const response = await fetch("http://127.0.0.1:5000/predict", {
// // //         method: "POST",
// // //         body: formData,
// // //       });
// // //       const data = await response.json();
// // //       setResult(data);

// // //       const detectedClass = data.class.toLowerCase();
// // //       if (detectedClass.includes("organic")) {
// // //         setIsRecyclable("Recyclable (Compostable)");
// // //       } else if (detectedClass.includes("non_hazardous")) {
// // //         setIsRecyclable("Recyclable");
// // //       } else if (detectedClass.includes("hazardous")) {
// // //         setIsRecyclable("Non-Recyclable");
// // //       } else {
// // //         setIsRecyclable("Non-Recyclable");
// // //       }

// // //       showNotification("Analysis completed successfully", "success");
// // //     } catch (error) {
// // //       console.error("Error:", error);
// // //       showNotification("Failed to analyze image", "error");
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleReport = async () => {
// // //     if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
// // //       showNotification("Please fill in all required fields", "error");
// // //       return;
// // //     }
  
// // //     setReportSubmitting(true);
// // //     const formData = new FormData();
// // //     formData.append("image", file);
// // //     formData.append("detectedClass", result.class);
// // //     formData.append("confidence", result.confidence);
// // //     formData.append("recyclability", isRecyclable);
// // //     formData.append("userFeedback", feedback);
// // //     formData.append("userEmail", userEmail);
// // //     formData.append("location", location);
  
// // //     try {
// // //       const response = await fetch("http://localhost:4000/api/reports", {
// // //         method: "POST",
// // //         body: formData,
// // //       });
  
// // //       if (response.ok) {
// // //         showNotification("Report submitted successfully!", "success");
// // //         setTimeout(() => window.location.reload(), 2000);
// // //       } else {
// // //         const errorData = await response.json();
// // //         showNotification(`Failed to submit report: ${errorData.error}`, "error");
// // //       }
// // //     } catch (error) {
// // //       console.error("Error:", error);
// // //       showNotification("An error occurred while submitting the report", "error");
// // //     } finally {
// // //       setReportSubmitting(false);
// // //     }
// // //   };

// // //   const getDisposalInstructions = (detectedClass) => {
// // //     const lowerCaseClass = detectedClass.toLowerCase();
// // //     if (lowerCaseClass.includes("organic")) {
// // //       return "This item is organic and compostable. Please dispose of it in a compost bin or use it for composting.";
// // //     } else if (lowerCaseClass.includes("non_hazardous")) {
// // //       return "This item is non-hazardous and recyclable. Please place it in the designated recycling bin.";
// // //     } else if (lowerCaseClass.includes("hazardous")) {
// // //       return "This item is hazardous and requires special disposal. Please take it to a hazardous waste collection facility.";
// // //     } else {
// // //       return "This item is non-recyclable. Please dispose of it in the general waste bin.";
// // //     }
// // //   };

// // //   const handleYoloClick = () => {
// // //     navigate("/Detect");
// // //   };

// // //   return (
// // //     <div className="scan-container">
// // //       {notification.show && (
// // //         <div className={`notification ${notification.type}`}>
// // //           {notification.type === "success" && <Check size={18} />}
// // //           {notification.type === "error" && <AlertCircle size={18} />}
// // //           {notification.message}
// // //         </div>
// // //       )}

// // //       <div className="header-section">
// // //         <h1 className="scan-title">Waste Scanner</h1>
// // //         <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
// // //         <div className="user-section">
// // //           {fetchingUser ? (
// // //             <div className="loading-indicator">
// // //               <Loader size={16} className="spinner" />
// // //               <span>Loading user profile...</span>
// // //             </div>
// // //           ) : userEmail ? (
// // //             <div className="user-info">
// // //               <span className="user-label">User:</span>
// // //               <span className="user-email">{userEmail}</span>
// // //             </div>
// // //           ) : (
// // //             <p className="user-email error">Not logged in</p>
// // //           )}
          
// // //           {fetchingLocation ? (
// // //             <div className="loading-indicator">
// // //               <Loader size={16} className="spinner" />
// // //               <span>Detecting location...</span>
// // //             </div>
// // //           ) : location ? (
// // //             <div className="location-info">
// // //               <span className="location-label">Location:</span>
// // //               <span className="location-value">{location}</span>
// // //             </div>
// // //           ) : null}
// // //         </div>
// // //       </div>

// // //       <div className="main-content">
// // //         <div className="upload-section">
// // //           <div className={`scan-box ${file ? 'has-image' : ''}`}>
// // //             {file ? (
// // //               <div className="image-container">
// // //                 <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
// // //                 <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
// // //                   <Trash2 size={20} />
// // //                 </button>
// // //               </div>
// // //             ) : (
// // //               <div className="placeholder">
// // //                 <UploadCloud size={64} />
// // //                 <p className="placeholder-text">Upload a waste item image for analysis</p>
// // //               </div>
// // //             )}
// // //           </div>

// // //           <div className="upload-controls">
// // //             <label className="upload-btn">
// // //               <UploadCloud size={22} /> 
// // //               <span>Upload Image</span>
// // //               <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
// // //             </label>
            
// // //             <button 
// // //               className={`scan-btn ${loading ? 'loading' : ''}`} 
// // //               onClick={handleSubmit} 
// // //               disabled={loading || !file}
// // //             >
// // //               {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
// // //               <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
// // //             </button>

// // //             <button className="yolo-btn" onClick={handleYoloClick}>
// // //               <span>YOLO</span>
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {result && (
// // //           <div className="result-section">
// // //             <div className="result-header">
// // //               <h2>Analysis Results</h2>
// // //               <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
// // //                 {isRecyclable}
// // //               </div>
// // //             </div>
            
// // //             <div className="result-card">
// // //               <div className="result-item">
// // //                 <span className="result-label">Detected Item:</span>
// // //                 <span className="result-value highlight">{result.class}</span>
// // //               </div>
              
// // //               <div className="result-item">
// // //                 <span className="result-label">Accuracy:</span>
// // //                 <div className="confidence-wrapper">
// // //                   <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
// // //                   <div className="confidence-bar">
// // //                     <div 
// // //                       className="confidence-level" 
// // //                       style={{ width: `${result.confidence * 100}%` }}
// // //                     ></div>
// // //                   </div>
// // //                 </div>
// // //               </div>
              
// // //               <div className="disposal-instructions">
// // //                 <h3>Disposal Instructions</h3>
// // //                 <p>{getDisposalInstructions(result.class)}</p>
// // //               </div>

// // //               {result.metrics && (
// // //                 <div className="metrics-section">
// // //                   <h3>Model Performance</h3>
// // //                   <p className="metrics-subtitle">Based on {result.metrics.total_samples} evaluation samples</p>
                  
// // //                   <div className="metrics-grid">
// // //                     <div className="metric-card">
// // //                       <span className="metric-label">Precision</span>
// // //                       <span className="metric-value">{result.metrics.precision.toFixed(2)}</span>
// // //                       <span className="metric-description">Correct positive predictions</span>
// // //                     </div>
                    
// // //                     <div className="metric-card">
// // //                       <span className="metric-label">Recall</span>
// // //                       <span className="metric-value">{result.metrics.recall.toFixed(2)}</span>
// // //                       <span className="metric-description">Actual positives identified</span>
// // //                     </div>
                    
// // //                     <div className="metric-card">
// // //                       <span className="metric-label">F1 Score</span>
// // //                       <span className="metric-value">{result.metrics.f1_score.toFixed(2)}</span>
// // //                       <span className="metric-description">Balance of precision and recall</span>
// // //                     </div>
// // //                   </div>

// // //                   <div className="confusion-matrix">
// // //                     <h4>Confusion Matrix</h4>
// // //                     <div className="matrix-container">
// // //                       <table>
// // //                         <thead>
// // //                           <tr>
// // //                             <th className="corner-cell">Actual \ Predicted</th>
// // //                             {result.metrics.confusion_matrix.labels.map((label, i) => (
// // //                               <th key={i}>{label}</th>
// // //                             ))}
// // //                           </tr>
// // //                         </thead>
// // //                         <tbody>
// // //                           {result.metrics.confusion_matrix.matrix.map((row, i) => (
// // //                             <tr key={i}>
// // //                               <td className="row-label">{result.metrics.confusion_matrix.labels[i]}</td>
// // //                               {row.map((cell, j) => (
// // //                                 <td key={j} className={i === j ? "correct" : ""}>
// // //                                   {cell}
// // //                                 </td>
// // //                               ))}
// // //                             </tr>
// // //                           ))}
// // //                         </tbody>
// // //                       </table>
// // //                     </div>
// // //                     <div className="matrix-legend">
// // //                       <div className="legend-item">
// // //                         <div className="legend-color correct"></div>
// // //                         <span>Correct Predictions</span>
// // //                       </div>
// // //                       <div className="legend-item">
// // //                         <div className="legend-color incorrect"></div>
// // //                         <span>Incorrect Predictions</span>
// // //                       </div>
// // //                     </div>
// // //                   </div>
// // //                 </div>
// // //               )}
// // //             </div>
            
// // //             <div className="feedback-section">
// // //               <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
// // //               <textarea 
// // //                 id="feedback"
// // //                 placeholder="Share your feedback about this prediction or report incorrect results..." 
// // //                 value={feedback} 
// // //                 onChange={(e) => setFeedback(e.target.value)} 
// // //                 className="feedback-input"
// // //               />
              
// // //               <button 
// // //                 className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
// // //                 onClick={handleReport}
// // //                 disabled={reportSubmitting || !feedback}
// // //               >
// // //                 {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
// // //                 <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
// // //               </button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Scan;

















// // import React, { useState, useEffect } from "react";
// // import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw } from "lucide-react";
// // import { useNavigate } from "react-router-dom";
// // import "../css/Scan.css";

// // const Scan = () => {
// //   const [file, setFile] = useState(null);
// //   const [result, setResult] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [userEmail, setUserEmail] = useState("");
// //   const [feedback, setFeedback] = useState("");
// //   const [location, setLocation] = useState("");
// //   const [isRecyclable, setIsRecyclable] = useState(null);
// //   const [fetchingUser, setFetchingUser] = useState(false);
// //   const [fetchingLocation, setFetchingLocation] = useState(false);
// //   const [reportSubmitting, setReportSubmitting] = useState(false);
// //   const [notification, setNotification] = useState({ show: false, message: "", type: "" });

// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const fetchUserEmail = async () => {
// //       setFetchingUser(true);
// //       try {
// //         const token = localStorage.getItem("token");
// //         if (!token) {
// //           showNotification("No token found. Please log in.", "error");
// //           setFetchingUser(false);
// //           return;
// //         }

// //         const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
// //           method: "GET",
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //           },
// //         });

// //         if (!response.ok) {
// //           throw new Error("Failed to fetch user details");
// //         }

// //         const data = await response.json();
// //         setUserEmail(data.email);
// //         showNotification("User profile loaded successfully", "success");
// //       } catch (error) {
// //         console.error("Error fetching user email:", error);
// //         showNotification("Error loading user profile", "error");
// //       } finally {
// //         setFetchingUser(false);
// //       }
// //     };

// //     fetchUserEmail();
// //   }, []);

// //   useEffect(() => {
// //     if ("geolocation" in navigator) {
// //       setFetchingLocation(true);
// //       navigator.geolocation.getCurrentPosition(async (position) => {
// //         const { latitude, longitude } = position.coords;
// //         try {
// //           const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
// //           const data = await res.json();
// //           setLocation(data.display_name);
// //           showNotification("Location detected", "success");
// //         } catch (error) {
// //           console.error("Error fetching location:", error);
// //           showNotification("Could not detect location", "error");
// //         } finally {
// //           setFetchingLocation(false);
// //         }
// //       }, (error) => {
// //         console.error("Error getting position:", error);
// //         showNotification("Location access denied", "error");
// //         setFetchingLocation(false);
// //       });
// //     } else {
// //       showNotification("Geolocation is not supported by your browser", "error");
// //     }
// //   }, []);

// //   const showNotification = (message, type = "info") => {
// //     setNotification({ show: true, message, type });
// //     setTimeout(() => {
// //       setNotification({ show: false, message: "", type: "" });
// //     }, 3000);
// //   };

// //   const handleFileChange = (event) => {
// //     const selectedFile = event.target.files[0];
// //     if (selectedFile) {
// //       setFile(selectedFile);
// //       showNotification("Image uploaded successfully", "success");
// //     }
// //   };

// //   const clearImage = () => {
// //     setFile(null);
// //     setResult(null);
// //     setFeedback("");
// //     showNotification("Image and results cleared", "info");
// //   };

// //   const handleSubmit = async (event) => {
// //     event.preventDefault();
// //     if (!file) {
// //       showNotification("Please upload an image", "error");
// //       return;
// //     }
// //     setLoading(true);
// //     const formData = new FormData();
// //     formData.append("file", file);

// //     try {
// //       const response = await fetch("http://127.0.0.1:5000/predict", {
// //         method: "POST",
// //         body: formData,
// //       });
// //       const data = await response.json();
// //       setResult(data);

// //       // Determine recyclability based on the detected class
// //       const detectedClass = data.class.toLowerCase();
// //       if (detectedClass.includes("organic")) {
// //         setIsRecyclable("Recyclable (Compostable)");
// //       } else if (detectedClass.includes("non_hazardous")) {
// //         setIsRecyclable("Recyclable");
// //       } else if (detectedClass.includes("hazardous")) {
// //         setIsRecyclable("Non-Recyclable");
// //       } else {
// //         setIsRecyclable("Non-Recyclable");
// //       }

// //       showNotification("Analysis completed successfully", "success");
// //     } catch (error) {
// //       console.error("Error:", error);
// //       showNotification("Failed to analyze image", "error");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleReport = async () => {
// //     if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
// //       showNotification("Please fill in all required fields", "error");
// //       return;
// //     }
  
// //     setReportSubmitting(true);
// //     const formData = new FormData();
// //     formData.append("image", file);
// //     formData.append("detectedClass", result.class);
// //     formData.append("confidence", result.confidence);
// //     formData.append("recyclability", isRecyclable);
// //     formData.append("userFeedback", feedback);
// //     formData.append("userEmail", userEmail);
// //     formData.append("location", location);
  
// //     try {
// //       const response = await fetch("http://localhost:4000/api/reports", {
// //         method: "POST",
// //         body: formData,
// //       });
  
// //       if (response.ok) {
// //         showNotification("Report submitted successfully!", "success");
// //         setTimeout(() => window.location.reload(), 2000);
// //       } else {
// //         const errorData = await response.json();
// //         showNotification(`Failed to submit report: ${errorData.error}`, "error");
// //       }
// //     } catch (error) {
// //       console.error("Error:", error);
// //       showNotification("An error occurred while submitting the report", "error");
// //     } finally {
// //       setReportSubmitting(false);
// //     }
// //   };

// //   const getDisposalInstructions = (detectedClass) => {
// //     const lowerCaseClass = detectedClass.toLowerCase();
// //     if (lowerCaseClass.includes("organic")) {
// //       return "This item is organic and compostable. Please dispose of it in a compost bin or use it for composting.";
// //     } else if (lowerCaseClass.includes("non_hazardous")) {
// //       return "This item is non-hazardous and recyclable. Please place it in the designated recycling bin.";
// //     } else if (lowerCaseClass.includes("hazardous")) {
// //       return "This item is hazardous and requires special disposal. Please take it to a hazardous waste collection facility.";
// //     } else {
// //       return "This item is non-recyclable. Please dispose of it in the general waste bin.";
// //     }
// //   };

// //   const handleYoloClick = () => {
// //     navigate("/Detect");
// //   };

// //   return (
// //     <div className="scan-container">
// //       {notification.show && (
// //         <div className={`notification ${notification.type}`}>
// //           {notification.type === "success" && <Check size={18} />}
// //           {notification.type === "error" && <AlertCircle size={18} />}
// //           {notification.message}
// //         </div>
// //       )}

// //       <div className="header-section">
// //         <h1 className="scan-title">Waste Scanner</h1>
// //         <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
// //         <div className="user-section">
// //           {fetchingUser ? (
// //             <div className="loading-indicator">
// //               <Loader size={16} className="spinner" />
// //               <span>Loading user profile...</span>
// //             </div>
// //           ) : userEmail ? (
// //             <div className="user-info">
// //               <span className="user-label">User:</span>
// //               <span className="user-email">{userEmail}</span>
// //             </div>
// //           ) : (
// //             <p className="user-email error">Not logged in</p>
// //           )}
          
// //           {fetchingLocation ? (
// //             <div className="loading-indicator">
// //               <Loader size={16} className="spinner" />
// //               <span>Detecting location...</span>
// //             </div>
// //           ) : location ? (
// //             <div className="location-info">
// //               <span className="location-label">Location:</span>
// //               <span className="location-value">{location}</span>
// //             </div>
// //           ) : null}
// //         </div>
// //       </div>

// //       <div className="main-content">
// //         <div className="upload-section">
// //           <div className={`scan-box ${file ? 'has-image' : ''}`}>
// //             {file ? (
// //               <div className="image-container">
// //                 <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
// //                 <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
// //                   <Trash2 size={20} />
// //                 </button>
// //               </div>
// //             ) : (
// //               <div className="placeholder">
// //                 <UploadCloud size={64} />
// //                 <p className="placeholder-text">Upload a waste item image for analysis</p>
// //               </div>
// //             )}
// //           </div>

// //           <div className="upload-controls">
// //             <label className="upload-btn">
// //               <UploadCloud size={22} /> 
// //               <span>Upload Image</span>
// //               <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
// //             </label>
            
// //             <button 
// //               className={`scan-btn ${loading ? 'loading' : ''}`} 
// //               onClick={handleSubmit} 
// //               disabled={loading || !file}
// //             >
// //               {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
// //               <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
// //             </button>

// //             <button className="yolo-btn" onClick={handleYoloClick}>
// //               <span>YOLO</span>
// //             </button>
// //           </div>
// //         </div>

// //         {result && (
// //           <div className="result-section">
// //             <div className="result-header">
// //               <h2>Analysis Results</h2>
// //               <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
// //                 {isRecyclable}
// //               </div>
// //             </div>
            
// //             <div className="result-card">
// //               <div className="result-item">
// //                 <span className="result-label">Detected Item:</span>
// //                 <span className="result-value highlight">{result.class}</span>
// //               </div>
              
// //               <div className="result-item">
// //                 <span className="result-label">Accuracy:</span>
// //                 <div className="confidence-wrapper">
// //                   <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
// //                   <div className="confidence-bar">
// //                     <div 
// //                       className="confidence-level" 
// //                       style={{ width: `${result.confidence * 100}%` }}
// //                     ></div>
// //                   </div>
// //                 </div>
// //               </div>
              
// //               <div className="metrics-grid">
// //                 <div className="metric-item">
// //                   <span className="metric-label">Precision:</span>
// //                   <span className="metric-value">{(result.precision * 100).toFixed(2)}%</span>
// //                 </div>
// //                 <div className="metric-item">
// //                   <span className="metric-label">Recall:</span>
// //                   <span className="metric-value">{(result.recall * 100).toFixed(2)}%</span>
// //                 </div>
// //                 <div className="metric-item">
// //                   <span className="metric-label">F1 Score:</span>
// //                   <span className="metric-value">{(result.f1_score * 100).toFixed(2)}%</span>
// //                 </div>
// //               </div>
              
// //               <div className="disposal-instructions">
// //                 <h3>Disposal Instructions</h3>
// //                 <p>{getDisposalInstructions(result.class)}</p>
// //               </div>
// //             </div>
            
// //             <div className="feedback-section">
// //               <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
// //               <textarea 
// //                 id="feedback"
// //                 placeholder="Share your feedback about this prediction or report incorrect results..." 
// //                 value={feedback} 
// //                 onChange={(e) => setFeedback(e.target.value)} 
// //                 className="feedback-input"
// //               />
              
// //               <button 
// //                 className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
// //                 onClick={handleReport}
// //                 disabled={reportSubmitting || !feedback}
// //               >
// //                 {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
// //                 <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Scan;





// import React, { useState, useEffect } from "react";
// import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import "../css/Scan.css";

// const Scan = () => {
//   const [file, setFile] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [feedback, setFeedback] = useState("");
//   const [location, setLocation] = useState("");
//   const [isRecyclable, setIsRecyclable] = useState(null);
//   const [fetchingUser, setFetchingUser] = useState(false);
//   const [fetchingLocation, setFetchingLocation] = useState(false);
//   const [reportSubmitting, setReportSubmitting] = useState(false);
//   const [notification, setNotification] = useState({ show: false, message: "", type: "" });

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUserEmail = async () => {
//       setFetchingUser(true);
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           showNotification("No token found. Please log in.", "error");
//           setFetchingUser(false);
//           return;
//         }

//         const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error("Failed to fetch user details");
//         }

//         const data = await response.json();
//         setUserEmail(data.email);
//         showNotification("User profile loaded successfully", "success");
//       } catch (error) {
//         console.error("Error fetching user email:", error);
//         showNotification("Error loading user profile", "error");
//       } finally {
//         setFetchingUser(false);
//       }
//     };

//     fetchUserEmail();
//   }, []);

//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       setFetchingLocation(true);
//       navigator.geolocation.getCurrentPosition(async (position) => {
//         const { latitude, longitude } = position.coords;
//         try {
//           const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
//           const data = await res.json();
//           setLocation(data.display_name);
//           showNotification("Location detected", "success");
//         } catch (error) {
//           console.error("Error fetching location:", error);
//           showNotification("Could not detect location", "error");
//         } finally {
//           setFetchingLocation(false);
//         }
//       }, (error) => {
//         console.error("Error getting position:", error);
//         showNotification("Location access denied", "error");
//         setFetchingLocation(false);
//       });
//     } else {
//       showNotification("Geolocation is not supported by your browser", "error");
//     }
//   }, []);

//   const showNotification = (message, type = "info") => {
//     setNotification({ show: true, message, type });
//     setTimeout(() => {
//       setNotification({ show: false, message: "", type: "" });
//     }, 3000);
//   };

//   const handleFileChange = (event) => {
//     const selectedFile = event.target.files[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       showNotification("Image uploaded successfully", "success");
//     }
//   };

//   const clearImage = () => {
//     setFile(null);
//     setResult(null);
//     setFeedback("");
//     showNotification("Image and results cleared", "info");
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!file) {
//       showNotification("Please upload an image", "error");
//       return;
//     }
//     setLoading(true);
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/predict", {
//         method: "POST",
//         body: formData,
//       });
      
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
      
//       const data = await response.json();
//       setResult(data);

//       const detectedClass = data.class.toLowerCase();
//       if (detectedClass.includes("organic")) {
//         setIsRecyclable("Recyclable (Compostable)");
//       } else if (detectedClass.includes("non_hazardous")) {
//         setIsRecyclable("Recyclable");
//       } else if (detectedClass.includes("hazardous")) {
//         setIsRecyclable("Non-Recyclable");
//       } else {
//         setIsRecyclable("Non-Recyclable");
//       }

//       showNotification("Analysis completed successfully", "success");
//     } catch (error) {
//       console.error("Error:", error);
//       showNotification("Failed to analyze image", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReport = async () => {
//     if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
//       showNotification("Please fill in all required fields", "error");
//       return;
//     }
  
//     setReportSubmitting(true);
//     const formData = new FormData();
//     formData.append("image", file);
//     formData.append("detectedClass", result.class);
//     formData.append("confidence", result.confidence);
//     formData.append("recyclability", isRecyclable);
//     formData.append("userFeedback", feedback);
//     formData.append("userEmail", userEmail);
//     formData.append("location", location);
  
//     try {
//       const response = await fetch("http://localhost:4000/api/reports", {
//         method: "POST",
//         body: formData,
//       });
  
//       if (response.ok) {
//         showNotification("Report submitted successfully!", "success");
//         setTimeout(() => window.location.reload(), 2000);
//       } else {
//         const errorData = await response.json();
//         showNotification(`Failed to submit report: ${errorData.error}`, "error");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       showNotification("An error occurred while submitting the report", "error");
//     } finally {
//       setReportSubmitting(false);
//     }
//   };

//   const getDisposalInstructions = (detectedClass) => {
//     const lowerCaseClass = detectedClass.toLowerCase();
//     if (lowerCaseClass.includes("organic")) {
//       return "This item is organic and compostable. Please dispose of it in a compost bin or use it for composting.";
//     } else if (lowerCaseClass.includes("non_hazardous")) {
//       return "This item is non-hazardous and recyclable. Please place it in the designated recycling bin.";
//     } else if (lowerCaseClass.includes("hazardous")) {
//       return "This item is hazardous and requires special disposal. Please take it to a hazardous waste collection facility.";
//     } else {
//       return "This item is non-recyclable. Please dispose of it in the general waste bin.";
//     }
//   };

//   const renderConfusionMatrix = () => {
//     if (!result?.confusion_matrix) return null;

//     const { labels, matrix, current_prediction } = result.confusion_matrix;
//     const maxValue = Math.max(...matrix.flat());

//     return (
//       <div className="confusion-matrix">
//         <h3>Classification Performance</h3>
//         <div className="matrix-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Actual \ Predicted</th>
//                 {labels.map((label, i) => (
//                   <th key={i} className={i === current_prediction ? "current-col-header" : ""}>
//                     {label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {matrix.map((row, i) => (
//                 <tr key={i}>
//                   <td className={`row-label ${i === current_prediction ? "current-row-header" : ""}`}>
//                     {labels[i]}
//                   </td>
//                   {row.map((cell, j) => {
//                     const opacity = cell > 0 ? Math.min(1, cell / maxValue * 1.5) : 0;
//                     return (
//                       <td
//                         key={j}
//                         className={`
//                           ${i === j ? "diagonal-cell" : ""}
//                           ${j === current_prediction ? "current-col" : ""}
//                           ${i === current_prediction ? "current-row" : ""}
//                         `}
//                         style={{
//                           backgroundColor: `rgba(76, 175, 80, ${opacity})`,
//                           color: opacity > 0.6 ? "white" : "inherit"
//                         }}
//                       >
//                         {cell > 0 ? cell : ""}
//                       </td>
//                     );
//                   })}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         <div className="matrix-legend">
//           <div className="legend-item">
//             <span className="legend-box diagonal-cell"></span>
//             <span>Correct Predictions</span>
//           </div>
//           <div className="legend-item">
//             <span className="legend-box current-cell"></span>
//             <span>Current Prediction</span>
//           </div>
//           <div className="legend-item">
//             <span className="legend-box error-cell"></span>
//             <span>Common Errors</span>
//           </div>
//         </div>
//         <p className="matrix-note">
//           This matrix shows simulated classification patterns based on model performance.
//           Darker cells indicate more frequent predictions.
//         </p>
//       </div>
//     );
//   };

//   const handleYoloClick = () => {
//     navigate("/Detect");
//   };

//   return (
//     <div className="scan-container">
//       {notification.show && (
//         <div className={`notification ${notification.type}`}>
//           {notification.type === "success" && <Check size={18} />}
//           {notification.type === "error" && <AlertCircle size={18} />}
//           {notification.message}
//         </div>
//       )}

//       <div className="header-section">
//         <h1 className="scan-title">Waste Scanner</h1>
//         <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
//         <div className="user-section">
//           {fetchingUser ? (
//             <div className="loading-indicator">
//               <Loader size={16} className="spinner" />
//               <span>Loading user profile...</span>
//             </div>
//           ) : userEmail ? (
//             <div className="user-info">
//               <span className="user-label">User:</span>
//               <span className="user-email">{userEmail}</span>
//             </div>
//           ) : (
//             <p className="user-email error">Not logged in</p>
//           )}
          
//           {fetchingLocation ? (
//             <div className="loading-indicator">
//               <Loader size={16} className="spinner" />
//               <span>Detecting location...</span>
//             </div>
//           ) : location ? (
//             <div className="location-info">
//               <span className="location-label">Location:</span>
//               <span className="location-value">{location}</span>
//             </div>
//           ) : null}
//         </div>
//       </div>

//       <div className="main-content">
//         <div className="upload-section">
//           <div className={`scan-box ${file ? 'has-image' : ''}`}>
//             {file ? (
//               <div className="image-container">
//                 <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
//                 <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             ) : (
//               <div className="placeholder">
//                 <UploadCloud size={64} />
//                 <p className="placeholder-text">Upload a waste item image for analysis</p>
//               </div>
//             )}
//           </div>

//           <div className="upload-controls">
//             <label className="upload-btn">
//               <UploadCloud size={22} /> 
//               <span>Upload Image</span>
//               <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
//             </label>
            
//             <button 
//               className={`scan-btn ${loading ? 'loading' : ''}`} 
//               onClick={handleSubmit} 
//               disabled={loading || !file}
//             >
//               {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
//               <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
//             </button>

//             <button className="yolo-btn" onClick={handleYoloClick}>
//               <span>YOLO</span>
//             </button>
//           </div>
//         </div>

//         {result && (
//           <div className="result-section">
//             <div className="result-header">
//               <h2>Analysis Results</h2>
//               <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
//                 {isRecyclable}
//               </div>
//             </div>
            
//             <div className="result-card">
//               <div className="result-item">
//                 <span className="result-label">Detected Item:</span>
//                 <span className="result-value highlight">{result.class}</span>
//               </div>
              
//               <div className="result-item">
//                 <span className="result-label">Accuracy:</span>
//                 <div className="confidence-wrapper">
//                   <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
//                   <div className="confidence-bar">
//                     <div 
//                       className="confidence-level" 
//                       style={{ width: `${result.confidence * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="metrics-grid">
//                 <div className="metric-item">
//                   <span className="metric-label">Precision:</span>
//                   <span className="metric-value">{(result.precision * 100).toFixed(2)}%</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="metric-label">Recall:</span>
//                   <span className="metric-value">{(result.recall * 100).toFixed(2)}%</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="metric-label">F1 Score:</span>
//                   <span className="metric-value">{(result.f1_score * 100).toFixed(2)}%</span>
//                 </div>
//               </div>
              
//               {renderConfusionMatrix()}
              
//               <div className="disposal-instructions">
//                 <h3>Disposal Instructions</h3>
//                 <p>{getDisposalInstructions(result.class)}</p>
//               </div>
//             </div>
            
//             <div className="feedback-section">
//               <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
//               <textarea 
//                 id="feedback"
//                 placeholder="Share your feedback about this prediction or report incorrect results..." 
//                 value={feedback} 
//                 onChange={(e) => setFeedback(e.target.value)} 
//                 className="feedback-input"
//               />
              
//               <button 
//                 className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
//                 onClick={handleReport}
//                 disabled={reportSubmitting || !feedback}
//               >
//                 {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
//                 <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Scan;





// final

// import React, { useState, useEffect } from "react";
// import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw, MapPin, Recycle, Leaf, Flame } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { LoadScript, GoogleMap, Marker, InfoWindow } from "@react-google-maps/api";
// import "../css/Scan.css";

// const Scan = () => {
//   const [file, setFile] = useState(null);
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [feedback, setFeedback] = useState("");
//   const [location, setLocation] = useState("");
//   const [isRecyclable, setIsRecyclable] = useState(null);
//   const [fetchingUser, setFetchingUser] = useState(false);
//   const [fetchingLocation, setFetchingLocation] = useState(false);
//   const [reportSubmitting, setReportSubmitting] = useState(false);
//   const [notification, setNotification] = useState({ show: false, message: "", type: "" });
//   const [disposalFacilities, setDisposalFacilities] = useState([]);
//   const [reuseIdeas, setReuseIdeas] = useState([]);
//   const [selectedFacility, setSelectedFacility] = useState(null);
//   const [userPosition, setUserPosition] = useState(null);
//   const [mapLoaded, setMapLoaded] = useState(false);

//   const navigate = useNavigate();

//   // Google Maps configuration
//   const mapContainerStyle = {
//     width: '100%',
//     height: '400px'
//   };
  
//   const center = userPosition || { lat: 0, lng: 0 };
//   const googleMapsApiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

//   // Sample reuse ideas for different waste types
//   const sampleReuseIdeas = {
//     plastic: [
//       "Use as plant pots",
//       "Create storage containers",
//       "Make DIY crafts"
//     ],
//     paper: [
//       "Use for notes or drawing",
//       "Create papier-mâché projects",
//       "Use as packaging material"
//     ],
//     metal: [
//       "Create DIY decorations",
//       "Use for small hardware projects",
//       "Repurpose as garden markers"
//     ],
//     glass: [
//       "Use as vases or candle holders",
//       "Create terrariums",
//       "Repurpose as storage jars"
//     ],
//     organic: [
//       "Compost at home",
//       "Use as animal feed (if applicable)",
//       "Create natural dyes"
//     ]
//   };

//   useEffect(() => {
//     const fetchUserEmail = async () => {
//       setFetchingUser(true);
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           showNotification("No token found. Please log in.", "error");
//           setFetchingUser(false);
//           return;
//         }

//         const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!response.ok) {
//           throw new Error("Failed to fetch user details");
//         }

//         const data = await response.json();
//         setUserEmail(data.email);
//         showNotification("User profile loaded successfully", "success");
//       } catch (error) {
//         console.error("Error fetching user email:", error);
//         showNotification("Error loading user profile", "error");
//       } finally {
//         setFetchingUser(false);
//       }
//     };

//     fetchUserEmail();
//   }, []);

//   useEffect(() => {
//     if ("geolocation" in navigator) {
//       setFetchingLocation(true);
//       navigator.geolocation.getCurrentPosition(async (position) => {
//         const { latitude, longitude } = position.coords;
//         setUserPosition({ lat: latitude, lng: longitude });
        
//         try {
//           // Get readable location name
//           const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
//           const data = await res.json();
//           setLocation(data.display_name);
//           showNotification("Location detected", "success");
          
//         } catch (error) {
//           console.error("Error fetching location:", error);
//           showNotification("Could not detect location name", "error");
//         } finally {
//           setFetchingLocation(false);
//         }
//       }, (error) => {
//         console.error("Error getting position:", error);
//         showNotification("Location access denied", "error");
//         setFetchingLocation(false);
//       });
//     } else {
//       showNotification("Geolocation is not supported by your browser", "error");
//     }
//   }, []);

//   const fetchNearbyFacilities = async (wasteType) => {
//     if (!userPosition) return;
    
//     try {
//       // In a real app, you would use the Google Places API or your own backend service
//       // For this example, we'll simulate fetching nearby facilities based on waste type
//       let placeTypes = "";
      
//       switch(wasteType) {
//         case "organic":
//           placeTypes = "compost_facility,recycling_center";
//           break;
//         case "recyclable":
//           placeTypes = "recycling_center";
//           break;
//         case "hazardous":
//           placeTypes = "hazardous_waste_facility";
//           break;
//         default:
//           placeTypes = "recycling_center,waste_management";
//       }
      
//       // Simulate API call delay
//       await new Promise(resolve => setTimeout(resolve, 1000));
      
//       // Mock data - in a real app, replace with actual API response
//       const mockFacilities = [
//         {
//           id: 1,
//           name: "City Recycling Center",
//           address: "123 Eco Way, Green City",
//           position: {
//             lat: userPosition.lat + 0.01,
//             lng: userPosition.lng + 0.01
//           },
//           type: "recycling",
//           distance: "1.2 km"
//         },
//         {
//           id: 2,
//           name: "Community Compost Site",
//           address: "456 Green Lane, Green City",
//           position: {
//             lat: userPosition.lat - 0.005,
//             lng: userPosition.lng + 0.008
//           },
//           type: "compost",
//           distance: "0.8 km"
//         },
//         {
//           id: 3,
//           name: "Hazardous Waste Facility",
//           address: "789 Safety Blvd, Green City",
//           position: {
//             lat: userPosition.lat + 0.015,
//             lng: userPosition.lng - 0.01
//           },
//           type: "hazardous",
//           distance: "1.5 km"
//         }
//       ];
      
//       // Filter based on waste type
//       const filteredFacilities = mockFacilities.filter(facility => {
//         if (wasteType === "organic") {
//           return facility.type === "compost";
//         } else if (wasteType === "recyclable") {
//           return facility.type === "recycling";
//         } else if (wasteType === "hazardous") {
//           return facility.type === "hazardous";
//         }
//         return true;
//       });
      
//       setDisposalFacilities(filteredFacilities);
      
//     } catch (error) {
//       console.error("Error fetching nearby facilities:", error);
//       showNotification("Failed to load nearby facilities", "error");
//     }
//   };

//   const showNotification = (message, type = "info") => {
//     setNotification({ show: true, message, type });
//     setTimeout(() => {
//       setNotification({ show: false, message: "", type: "" });
//     }, 3000);
//   };

//   const handleFileChange = (event) => {
//     const selectedFile = event.target.files[0];
//     if (selectedFile) {
//       setFile(selectedFile);
//       showNotification("Image uploaded successfully", "success");
//     }
//   };

//   const clearImage = () => {
//     setFile(null);
//     setResult(null);
//     setFeedback("");
//     setReuseIdeas([]);
//     setDisposalFacilities([]);
//     showNotification("Image and results cleared", "info");
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!file) {
//       showNotification("Please upload an image", "error");
//       return;
//     }
//     setLoading(true);
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/predict", {
//         method: "POST",
//         body: formData,
//       });
      
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
      
//       const data = await response.json();
//       setResult(data);

//       const detectedClass = data.class.toLowerCase();
//       let recyclability = "Non-Recyclable";
//       let wasteType = "general";
      
//       if (detectedClass.includes("organic")) {
//         recyclability = "Recyclable (Compostable)";
//         wasteType = "organic";
//       } else if (detectedClass.includes("non_hazardous")) {
//         recyclability = "Recyclable";
//         wasteType = "recyclable";
//       } else if (detectedClass.includes("hazardous")) {
//         recyclability = "Non-Recyclable (Hazardous)";
//         wasteType = "hazardous";
//       }
      
//       setIsRecyclable(recyclability);
      
//       // Set reuse ideas based on waste type
//       if (detectedClass.includes("plastic")) {
//         setReuseIdeas(sampleReuseIdeas.plastic);
//       } else if (detectedClass.includes("paper")) {
//         setReuseIdeas(sampleReuseIdeas.paper);
//       } else if (detectedClass.includes("metal")) {
//         setReuseIdeas(sampleReuseIdeas.metal);
//       } else if (detectedClass.includes("glass")) {
//         setReuseIdeas(sampleReuseIdeas.glass);
//       } else if (detectedClass.includes("organic")) {
//         setReuseIdeas(sampleReuseIdeas.organic);
//       }
      
//       // Fetch nearby facilities based on waste type
//       fetchNearbyFacilities(wasteType);

//       showNotification("Analysis completed successfully", "success");
//     } catch (error) {
//       console.error("Error:", error);
//       showNotification("Failed to analyze image", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReport = async () => {
//     if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
//       showNotification("Please fill in all required fields", "error");
//       return;
//     }
  
//     setReportSubmitting(true);
//     const formData = new FormData();
//     formData.append("image", file);
//     formData.append("detectedClass", result.class);
//     formData.append("confidence", result.confidence);
//     formData.append("recyclability", isRecyclable);
//     formData.append("userFeedback", feedback);
//     formData.append("userEmail", userEmail);
//     formData.append("location", location);
  
//     try {
//       const response = await fetch("http://localhost:4000/api/reports", {
//         method: "POST",
//         body: formData,
//       });
  
//       if (response.ok) {
//         showNotification("Report submitted successfully!", "success");
//         setTimeout(() => window.location.reload(), 2000);
//       } else {
//         const errorData = await response.json();
//         showNotification(`Failed to submit report: ${errorData.error}`, "error");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       showNotification("An error occurred while submitting the report", "error");
//     } finally {
//       setReportSubmitting(false);
//     }
//   };

//   const getDisposalInstructions = (detectedClass) => {
//     const lowerCaseClass = detectedClass.toLowerCase();
//     if (lowerCaseClass.includes("organic")) {
//       return "This item is organic and compostable. Please dispose of it in a compost bin or use it for composting.";
//     } else if (lowerCaseClass.includes("non_hazardous")) {
//       return "This item is non-hazardous and recyclable. Please place it in the designated recycling bin after cleaning if necessary.";
//     } else if (lowerCaseClass.includes("hazardous")) {
//       return "This item is hazardous and requires special disposal. Do not mix with regular trash. Please take it to a hazardous waste collection facility.";
//     } else {
//       return "This item is non-recyclable. Please dispose of it in the general waste bin. Consider reducing use of such items in the future.";
//     }
//   };

//   const getWasteCategoryIcon = (type) => {
//     switch(type) {
//       case "compost":
//         return <Leaf size={16} />;
//       case "recycling":
//         return <Recycle size={16} />;
//       case "hazardous":
//         return <Flame size={16} />;
//       default:
//         return <MapPin size={16} />;
//     }
//   };

//   const renderConfusionMatrix = () => {
//     if (!result?.confusion_matrix) return null;

//     const { labels, matrix, current_prediction } = result.confusion_matrix;
//     const maxValue = Math.max(...matrix.flat());

//     return (
//       <div className="confusion-matrix">
//         <h3>Classification Performance</h3>
//         <div className="matrix-container">
//           <table>
//             <thead>
//               <tr>
//                 <th>Actual \ Predicted</th>
//                 {labels.map((label, i) => (
//                   <th key={i} className={i === current_prediction ? "current-col-header" : ""}>
//                     {label}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {matrix.map((row, i) => (
//                 <tr key={i}>
//                   <td className={`row-label ${i === current_prediction ? "current-row-header" : ""}`}>
//                     {labels[i]}
//                   </td>
//                   {row.map((cell, j) => {
//                     const opacity = cell > 0 ? Math.min(1, cell / maxValue * 1.5) : 0;
//                     return (
//                       <td
//                         key={j}
//                         className={`
//                           ${i === j ? "diagonal-cell" : ""}
//                           ${j === current_prediction ? "current-col" : ""}
//                           ${i === current_prediction ? "current-row" : ""}
//                         `}
//                         style={{
//                           backgroundColor: `rgba(76, 175, 80, ${opacity})`,
//                           color: opacity > 0.6 ? "white" : "inherit"
//                         }}
//                       >
//                         {cell > 0 ? cell : ""}
//                       </td>
//                     );
//                   })}
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//         <div className="matrix-legend">
//           <div className="legend-item">
//             <span className="legend-box diagonal-cell"></span>
//             <span>Correct Predictions</span>
//           </div>
//           <div className="legend-item">
//             <span className="legend-box current-cell"></span>
//             <span>Current Prediction</span>
//           </div>
//           <div className="legend-item">
//             <span className="legend-box error-cell"></span>
//             <span>Common Errors</span>
//           </div>
//         </div>
//         <p className="matrix-note">
//           This matrix shows simulated classification patterns based on model performance.
//           Darker cells indicate more frequent predictions.
//         </p>
//       </div>
//     );
//   };

//   const handleYoloClick = () => {
//     navigate("/Detect");
//   };

//   return (
//     <div className="scan-container">
//       {notification.show && (
//         <div className={`notification ${notification.type}`}>
//           {notification.type === "success" && <Check size={18} />}
//           {notification.type === "error" && <AlertCircle size={18} />}
//           {notification.message}
//         </div>
//       )}

//       <div className="header-section">
//         <h1 className="scan-title">Waste Scanner</h1>
//         <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
//         <div className="user-section">
//           {fetchingUser ? (
//             <div className="loading-indicator">
//               <Loader size={16} className="spinner" />
//               <span>Loading user profile...</span>
//             </div>
//           ) : userEmail ? (
//             <div className="user-info">
//               <span className="user-label">User:</span>
//               <span className="user-email">{userEmail}</span>
//             </div>
//           ) : (
//             <p className="user-email error">Not logged in</p>
//           )}
          
//           {fetchingLocation ? (
//             <div className="loading-indicator">
//               <Loader size={16} className="spinner" />
//               <span>Detecting location...</span>
//             </div>
//           ) : location ? (
//             <div className="location-info">
//               <span className="location-label">Location:</span>
//               <span className="location-value">{location}</span>
//             </div>
//           ) : null}
//         </div>
//       </div>

//       <div className="main-content">
//         <div className="upload-section">
//           <div className={`scan-box ${file ? 'has-image' : ''}`}>
//             {file ? (
//               <div className="image-container">
//                 <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
//                 <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             ) : (
//               <div className="placeholder">
//                 <UploadCloud size={64} />
//                 <p className="placeholder-text">Upload a waste item image for analysis</p>
//               </div>
//             )}
//           </div>

//           <div className="upload-controls">
//             <label className="upload-btn">
//               <UploadCloud size={22} /> 
//               <span>Upload Image</span>
//               <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
//             </label>
            
//             <button 
//               className={`scan-btn ${loading ? 'loading' : ''}`} 
//               onClick={handleSubmit} 
//               disabled={loading || !file}
//             >
//               {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
//               <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
//             </button>

//             <button className="yolo-btn" onClick={handleYoloClick}>
//               <span>YOLO</span>
//             </button>
//           </div>
//         </div>

//         {result && (
//           <div className="result-section">
//             <div className="result-header">
//               <h2>Analysis Results</h2>
//               <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
//                 {isRecyclable}
//               </div>
//             </div>
            
//             <div className="result-card">
//               <div className="result-item">
//                 <span className="result-label">Detected Item:</span>
//                 <span className="result-value highlight">{result.class}</span>
//               </div>
              
//               <div className="result-item">
//                 <span className="result-label">Accuracy:</span>
//                 <div className="confidence-wrapper">
//                   <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
//                   <div className="confidence-bar">
//                     <div 
//                       className="confidence-level" 
//                       style={{ width: `${result.confidence * 100}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               </div>
              
//               <div className="metrics-grid">
//                 <div className="metric-item">
//                   <span className="metric-label">Precision:</span>
//                   <span className="metric-value">{(result.precision * 100).toFixed(2)}%</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="metric-label">Recall:</span>
//                   <span className="metric-value">{(result.recall * 100).toFixed(2)}%</span>
//                 </div>
//                 <div className="metric-item">
//                   <span className="metric-label">F1 Score:</span>
//                   <span className="metric-value">{(result.f1_score * 100).toFixed(2)}%</span>
//                 </div>
//               </div>
              
//               {renderConfusionMatrix()}
              
//               <div className="disposal-instructions">
//                 <h3>Disposal Instructions</h3>
//                 <p>{getDisposalInstructions(result.class)}</p>
//               </div>

//               {/* Reuse Ideas Section */}
//               {reuseIdeas.length > 0 && (
//                 <div className="reuse-section">
//                   <h3>Creative Reuse Ideas</h3>
//                   <ul className="reuse-ideas">
//                     {reuseIdeas.map((idea, index) => (
//                       <li key={index} className="reuse-idea">
//                         <span className="idea-bullet">•</span> {idea}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Nearby Processing Facilities with Map */}
//               {disposalFacilities.length > 0 && (
//                 <div className="facilities-section">
//                   <h3>Nearby Processing Facilities</h3>
                  
//                   <div className="facilities-map-container">
//                     <LoadScript
//                       googleMapsApiKey={googleMapsApiKey}
//                       onLoad={() => setMapLoaded(true)}
//                     >
//                       {mapLoaded && (
//                         <GoogleMap
//                           mapContainerStyle={mapContainerStyle}
//                           center={center}
//                           zoom={14}
//                         >
//                           {/* User location marker */}
//                           {userPosition && (
//                             <Marker
//                               position={userPosition}
//                               icon={{
//                                 url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
//                               }}
//                             />
//                           )}
                          
//                           {/* Facility markers */}
//                           {disposalFacilities.map((facility) => (
//                             <Marker
//                               key={facility.id}
//                               position={facility.position}
//                               onClick={() => setSelectedFacility(facility)}
//                               icon={{
//                                 url: facility.type === "compost" ? 
//                                   "http://maps.google.com/mapfiles/ms/icons/green-dot.png" :
//                                   facility.type === "hazardous" ?
//                                   "http://maps.google.com/mapfiles/ms/icons/red-dot.png" :
//                                   "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png"
//                               }}
//                             />
//                           ))}
                          
//                           {/* Info window for selected facility */}
//                           {selectedFacility && (
//                             <InfoWindow
//                               position={selectedFacility.position}
//                               onCloseClick={() => setSelectedFacility(null)}
//                             >
//                               <div className="facility-info-window">
//                                 <h4>{selectedFacility.name}</h4>
//                                 <p>{selectedFacility.address}</p>
//                                 <p>Distance: {selectedFacility.distance}</p>
//                                 <p className="facility-type">
//                                   {getWasteCategoryIcon(selectedFacility.type)}
//                                   <span>
//                                     {selectedFacility.type === "compost" ? "Compost Facility" :
//                                      selectedFacility.type === "recycling" ? "Recycling Center" :
//                                      "Hazardous Waste Facility"}
//                                   </span>
//                                 </p>
//                               </div>
//                             </InfoWindow>
//                           )}
//                         </GoogleMap>
//                       )}
//                     </LoadScript>
//                   </div>
                  
//                   <div className="facilities-list">
//                     {disposalFacilities.map((facility, index) => (
//                       <div key={index} className="facility-card" onClick={() => setSelectedFacility(facility)}>
//                         <div className="facility-icon">
//                           {getWasteCategoryIcon(facility.type)}
//                         </div>
//                         <div className="facility-details">
//                           <h4>{facility.name}</h4>
//                           <p className="facility-address">
//                             <MapPin size={14} /> {facility.address}
//                           </p>
//                           <p className="facility-distance">{facility.distance} away</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
            
//             <div className="feedback-section">
//               <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
//               <textarea 
//                 id="feedback"
//                 placeholder="Share your feedback about this prediction or report incorrect results..." 
//                 value={feedback} 
//                 onChange={(e) => setFeedback(e.target.value)} 
//                 className="feedback-input"
//               />
              
//               <button 
//                 className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
//                 onClick={handleReport}
//                 disabled={reportSubmitting || !feedback}
//               >
//                 {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
//                 <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Scan;


import React, { useState, useEffect } from "react";
import { UploadCloud, Loader, Check, AlertCircle, Trash2, RefreshCw, MapPin, Recycle, Leaf, Flame, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../css/Scan.css";

// Custom Icons
const userIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

const recycleIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2933/2933821.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

const compostIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

const hazardousIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1570/1570887.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [1, -34],
});

const Scan = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [location, setLocation] = useState(null);
  const [isRecyclable, setIsRecyclable] = useState(null);
  const [fetchingUser, setFetchingUser] = useState(false);
  const [fetchingLocation, setFetchingLocation] = useState(false);
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });
  const [disposalFacilities, setDisposalFacilities] = useState([]);
  const [reuseIdeas, setReuseIdeas] = useState([]);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [searchRadius, setSearchRadius] = useState(5000);
  const [showMatrixHelp, setShowMatrixHelp] = useState(false);

  const navigate = useNavigate();

  // Sample reuse ideas for different waste types
  const sampleReuseIdeas = {
    plastic: [
      "Use as plant pots - Clean plastic containers can be used as small plant pots for seedlings",
      "Create storage containers - Cut plastic bottles can be used to organize small items like screws, buttons, or craft supplies",
      "Make DIY crafts - Plastic items can be transformed into art projects, jewelry, or home decorations"
    ],
    paper: [
      "Use for notes or drawing - Use the blank side of used paper for notes or sketches",
      "Create papier-mâché projects - Shredded paper mixed with glue can create sculptures or pinatas",
      "Use as packaging material - Crumpled paper makes excellent protective packaging material"
    ],
    metal: [
      "Create DIY decorations - Clean metal cans can be painted and used as pencil holders or vases",
      "Use for small hardware projects - Metal scraps can be used for DIY repairs or art projects",
      "Repurpose as garden markers - Flattened metal cans can be cut into plant labels"
    ],
    glass: [
      "Use as vases or candle holders - Clean glass jars make excellent vases or candle containers",
      "Create terrariums - Glass containers can be used to create miniature indoor gardens",
      "Repurpose as storage jars - Glass jars are perfect for storing dry goods, spices, or craft supplies"
    ],
    organic: [
      "Compost at home - Organic waste can be composted to create nutrient-rich soil",
      "Use as animal feed (if applicable) - Some food scraps can be fed to chickens or other animals",
      "Create natural dyes - Certain organic materials can be used to dye fabrics naturally"
    ]
  };

  // Function to calculate distance
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
  };

  // Function to fetch recycling centers from Overpass API
  const fetchRecyclingCenters = async (lat, lon, radius, wasteType) => {
    try {
      let query = '';
      
      // Different queries based on waste type
      if (wasteType === "organic") {
        query = `
          [out:json];
          (
            node["amenity"="recycling"]["recycling:organic"="yes"](around:${radius},${lat},${lon});
            node["amenity"="waste_transfer_station"]["waste"="organic"](around:${radius},${lat},${lon});
          );
          out;
        `;
      } else if (wasteType === "hazardous") {
        query = `
          [out:json];
          (
            node["amenity"="recycling"]["recycling:hazardous_waste"="yes"](around:${radius},${lat},${lon});
            node["amenity"="waste_disposal"]["hazardous_waste"="yes"](around:${radius},${lat},${lon});
          );
          out;
        `;
      } else {
        // Default to general recycling
        query = `
          [out:json];
          (
            node["amenity"="recycling"](around:${radius},${lat},${lon});
            node["amenity"="waste_transfer_station"](around:${radius},${lat},${lon});
          );
          out;
        `;
      }

      const response = await fetch(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`
      );
      const data = await response.json();
      
      return data.elements.map((place) => ({
        id: place.id,
        lat: place.lat,
        lon: place.lon,
        name: place.tags?.name || "Waste Facility",
        type: wasteType === "organic" ? "compost" : 
              wasteType === "hazardous" ? "hazardous" : "recycling",
        materials: place.tags?.["recycling:material"] || "Various materials",
        address: place.tags?.["addr:street"] ? 
          `${place.tags["addr:street"]}, ${place.tags["addr:city"] || ""}` : 
          "Address not specified",
        distance: calculateDistance(lat, lon, place.lat, place.lon)
      }));
    } catch (error) {
      console.error("Error fetching recycling centers:", error);
      return [];
    }
  };

  useEffect(() => {
    const fetchUserEmail = async () => {
      setFetchingUser(true);
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          showNotification("No token found. Please log in.", "error");
          setFetchingUser(false);
          return;
        }

        const response = await fetch("http://127.0.0.1:4000/api/auth/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch user details");
        }

        const data = await response.json();
        setUserEmail(data.email);
        showNotification("User profile loaded successfully", "success");
      } catch (error) {
        console.error("Error fetching user email:", error);
        showNotification("Error loading user profile", "error");
      } finally {
        setFetchingUser(false);
      }
    };

    fetchUserEmail();
  }, []);

  useEffect(() => {
    if ("geolocation" in navigator) {
      setFetchingLocation(true);
      navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        
        try {
          // Get readable location name
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          setLocation(prev => ({
            ...prev,
            displayName: data.display_name
          }));
          showNotification("Location detected", "success");
          
        } catch (error) {
          console.error("Error fetching location:", error);
          showNotification("Could not detect location name", "error");
        } finally {
          setFetchingLocation(false);
        }
      }, (error) => {
        console.error("Error getting position:", error);
        showNotification("Location access denied", "error");
        setFetchingLocation(false);
      });
    } else {
      showNotification("Geolocation is not supported by your browser", "error");
    }
  }, []);

  const showNotification = (message, type = "info") => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: "", type: "" });
    }, 3000);
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      showNotification("Image uploaded successfully", "success");
    }
  };

  const clearImage = () => {
    setFile(null);
    setResult(null);
    setFeedback("");
    setReuseIdeas([]);
    setDisposalFacilities([]);
    showNotification("Image and results cleared", "info");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      showNotification("Please upload an image", "error");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setResult(data);

      const detectedClass = data.class.toLowerCase();
      let recyclability = "Non-Recyclable";
      let wasteType = "general";
      
      if (detectedClass.includes("organic")) {
        recyclability = "Recyclable (Compostable)";
        wasteType = "organic";
      } else if (detectedClass.includes("non_hazardous")) {
        recyclability = "Recyclable";
        wasteType = "recyclable";
      } else if (detectedClass.includes("hazardous")) {
        recyclability = "Non-Recyclable (Hazardous)";
        wasteType = "hazardous";
      }
      
      setIsRecyclable(recyclability);
      
      // Set reuse ideas based on waste type
      if (detectedClass.includes("plastic")) {
        setReuseIdeas(sampleReuseIdeas.plastic);
      } else if (detectedClass.includes("paper")) {
        setReuseIdeas(sampleReuseIdeas.paper);
      } else if (detectedClass.includes("metal")) {
        setReuseIdeas(sampleReuseIdeas.metal);
      } else if (detectedClass.includes("glass")) {
        setReuseIdeas(sampleReuseIdeas.glass);
      } else if (detectedClass.includes("organic")) {
        setReuseIdeas(sampleReuseIdeas.organic);
      }
      
      // Fetch nearby facilities based on waste type using real data
      if (location?.latitude && location?.longitude) {
        const facilities = await fetchRecyclingCenters(
          location.latitude, 
          location.longitude, 
          searchRadius, 
          wasteType
        );
        setDisposalFacilities(facilities);
      }

      showNotification("Analysis completed successfully", "success");
    } catch (error) {
      console.error("Error:", error);
      showNotification("Failed to analyze image", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleReport = async () => {
    if (!file || !result?.class || !result?.confidence || !feedback || !userEmail || !location) {
      showNotification("Please fill in all required fields", "error");
      return;
    }
  
    setReportSubmitting(true);
    const formData = new FormData();
    formData.append("image", file);
    formData.append("detectedClass", result.class);
    formData.append("confidence", result.confidence);
    formData.append("recyclability", isRecyclable);
    formData.append("userFeedback", feedback);
    formData.append("userEmail", userEmail);
    formData.append("location", location.displayName || "Unknown location");
  
    try {
      const response = await fetch("http://localhost:4000/api/reports", {
        method: "POST",
        body: formData,
      });
  
      if (response.ok) {
        showNotification("Report submitted successfully!", "success");
        setTimeout(() => window.location.reload(), 2000);
      } else {
        const errorData = await response.json();
        showNotification(`Failed to submit report: ${errorData.error}`, "error");
      }
    } catch (error) {
      console.error("Error:", error);
      showNotification("An error occurred while submitting the report", "error");
    } finally {
      setReportSubmitting(false);
    }
  };

  const getDisposalInstructions = (detectedClass) => {
    const lowerCaseClass = detectedClass.toLowerCase();
    
    if (lowerCaseClass.includes("organic")) {
      return [
        "This item is organic and compostable. Here's how to properly dispose of it:",
        "• If you have a home compost bin, add it there along with other organic materials",
        "• For yard waste, many municipalities offer curbside pickup of leaves and grass clippings",
        "• Food scraps can often be dropped off at community composting sites",
        "• Remove any non-compostable packaging before disposal",
        "• Layer green (nitrogen-rich) and brown (carbon-rich) materials for optimal composting"
      ];
    } else if (lowerCaseClass.includes("non_hazardous")) {
      return [
        "This item is non-hazardous and recyclable. Follow these guidelines:",
        "• Check your local recycling program for specific accepted materials",
        "• Rinse containers to remove food residue (a quick rinse is sufficient)",
        "• Keep materials loose - don't bag recyclables",
        "• Flatten cardboard boxes to save space",
        "• Remove caps from bottles unless specifically allowed in your area",
        "• Don't 'wishcycle' - only include items known to be accepted"
      ];
    } else if (lowerCaseClass.includes("hazardous")) {
      return [
        "This item is hazardous and requires special disposal. Important safety information:",
        "• Never dispose of hazardous waste in regular trash or drains",
        "• Store safely in original containers if possible",
        "• Keep out of reach of children and pets",
        "• Don't mix different hazardous materials",
        "• Take to authorized collection facilities - many communities hold periodic collection events",
        "• For batteries, tape terminals to prevent fires",
        "• For electronics, wipe personal data before recycling"
      ];
    } else {
      return [
        "This item is non-recyclable. Please follow these disposal guidelines:",
        "• Place in your regular trash bin",
        "• Consider reducing use of such items in the future",
        "• Look for alternative products with recyclable packaging",
        "• If the item is still usable, consider donating it",
        "• Break down large items to save space in your bin",
        "• Double-bag particularly messy waste to prevent leaks"
      ];
    }
  };

  const getWasteCategoryIcon = (type) => {
    switch(type) {
      case "compost":
        return compostIcon;
      case "recycling":
        return recycleIcon;
      case "hazardous":
        return hazardousIcon;
      default:
        return recycleIcon;
    }
  };

  const renderConfusionMatrix = () => {
    if (!result?.confusion_matrix) return null;

    const { labels, matrix, current_prediction } = result.confusion_matrix;
    const maxValue = Math.max(...matrix.flat());

    return (
      <div className="confusion-matrix">
        <div className="matrix-header">
          <h3>Classification Performance</h3>
          <button 
            className="matrix-help-btn"
            onClick={() => setShowMatrixHelp(!showMatrixHelp)}
            aria-label="Show confusion matrix help"
          >
            <Info size={18} />
          </button>
        </div>
        
        {showMatrixHelp && (
          <div className="matrix-help-text">
            <p>
              The confusion matrix shows how often the AI correctly identifies waste types (diagonal cells) 
              and where it makes mistakes (off-diagonal cells). Scores range from 0 (never correct) to 1 (always correct).
            </p>
            <ul>
              <li><strong>Precision</strong> ({(result.precision * 100).toFixed(2)}%): Measures how often the AI is correct when it predicts this waste type.</li>
              <li><strong>Recall</strong> ({(result.recall * 100).toFixed(2)}%): Measures how often the AI finds all instances of this waste type.</li>
              <li><strong>F1 Score</strong> ({(result.f1_score * 100).toFixed(2)}%): A balance between precision and recall.</li>
            </ul>
            <p>
              Darker green cells indicate stronger patterns. The highlighted row and column show the current prediction.
            </p>
          </div>
        )}
        
        <div className="matrix-container">
          <table>
            <thead>
              <tr>
                <th>Actual \ Predicted</th>
                {labels.map((label, i) => (
                  <th key={i} className={i === current_prediction ? "current-col-header" : ""}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, i) => (
                <tr key={i}>
                  <td className={`row-label ${i === current_prediction ? "current-row-header" : ""}`}>
                    {labels[i]}
                  </td>
                  {row.map((cell, j) => {
                    const opacity = cell > 0 ? Math.min(1, cell / maxValue * 1.5) : 0;
                    return (
                      <td
                        key={j}
                        className={`
                          ${i === j ? "diagonal-cell" : ""}
                          ${j === current_prediction ? "current-col" : ""}
                          ${i === current_prediction ? "current-row" : ""}
                        `}
                        style={{
                          backgroundColor: `rgba(76, 175, 80, ${opacity})`,
                          color: opacity > 0.6 ? "white" : "inherit"
                        }}
                      >
                        {cell > 0 ? cell.toFixed(2) : ""}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="matrix-legend">
          <div className="legend-item">
            <span className="legend-box diagonal-cell"></span>
            <span>Correct Predictions (True Positives)</span>
          </div>
          <div className="legend-item">
            <span className="legend-box current-cell"></span>
            <span>Current Prediction Path</span>
          </div>
          <div className="legend-item">
            <span className="legend-box error-cell"></span>
            <span>Common Misclassifications</span>
          </div>
        </div>
        <p className="matrix-note">
          This matrix shows classification patterns based on model training. Values range from 0 (never occurs) 
          to 1 (always occurs). The current prediction has a confidence score of {(result.confidence * 100).toFixed(2)}%.
        </p>
      </div>
    );
  };

  const handleYoloClick = () => {
    navigate("/Detect");
  };

  const ChangeMapCenter = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
      if (center) {
        map.flyTo(center, zoom);
      }
    }, [center, zoom, map]);
    return null;
  };

  return (
    <div className="scan-container">
      {notification.show && (
        <div className={`notification ${notification.type}`}>
          {notification.type === "success" && <Check size={18} />}
          {notification.type === "error" && <AlertCircle size={18} />}
          {notification.message}
        </div>
      )}

      <div className="header-section">
        <h1 className="scan-title">Waste Scanner</h1>
        <p className="subtitle">Upload an image of waste for AI identification and disposal guidance.</p>
      
        <div className="user-section">
          {fetchingUser ? (
            <div className="loading-indicator">
              <Loader size={16} className="spinner" />
              <span>Loading user profile...</span>
            </div>
          ) : userEmail ? (
            <div className="user-info">
              <span className="user-label">User:</span>
              <span className="user-email">{userEmail}</span>
            </div>
          ) : (
            <p className="user-email error">Not logged in</p>
          )}
          
          {fetchingLocation ? (
            <div className="loading-indicator">
              <Loader size={16} className="spinner" />
              <span>Detecting location...</span>
            </div>
          ) : location?.displayName ? (
            <div className="location-info">
              <span className="location-label">Location:</span>
              <span className="location-value">{location.displayName}</span>
            </div>
          ) : location ? (
            <div className="location-info">
              <span className="location-label">Coordinates:</span>
              <span className="location-value">{location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="main-content">
        <div className="upload-section">
          <div className={`scan-box ${file ? 'has-image' : ''}`}>
            {file ? (
              <div className="image-container">
                <img src={URL.createObjectURL(file)} alt="Preview" className="preview-image" />
                <button className="clear-image-btn" onClick={clearImage} title="Clear Image">
                  <Trash2 size={20} />
                </button>
              </div>
            ) : (
              <div className="placeholder">
                <UploadCloud size={64} />
                <p className="placeholder-text">Upload a waste item image for analysis</p>
              </div>
            )}
          </div>

          <div className="upload-controls">
            <label className="upload-btn">
              <UploadCloud size={22} /> 
              <span>Upload Image</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
            
            <button 
              className={`scan-btn ${loading ? 'loading' : ''}`} 
              onClick={handleSubmit} 
              disabled={loading || !file}
            >
              {loading ? <Loader size={22} className="spinner" /> : <RefreshCw size={22} />}
              <span>{loading ? "Analyzing..." : "Analyze Waste"}</span>
            </button>

            <button className="yolo-btn" onClick={handleYoloClick}>
              <span>YOLO</span>
            </button>
          </div>
        </div>

        {result && (
          <div className="result-section">
            <div className="result-header">
              <h2>Analysis Results</h2>
              <div className={`recyclability-badge ${isRecyclable.includes("Recyclable") ? "recyclable" : "non-recyclable"}`}>
                {isRecyclable}
              </div>
            </div>
            
            {/* AI Disclaimer Section */}
            <div className="ai-disclaimer">
              <AlertCircle size={18} className="disclaimer-icon" />
              <div className="disclaimer-content">
                <h4>Important Note About AI Predictions</h4>
                <p>
                  While our AI waste classification system is highly accurate, it may occasionally make mistakes in identification. 
                  Waste materials can be complex and sometimes visually similar between categories. 
                  We recommend:
                </p>
                <ul>
                  <li><strong>Verify the classification</strong> - Check if the result matches what you know about the item</li>
                  <li><strong>Consider local guidelines</strong> - Recycling rules vary by location</li>
                  <li><strong>When in doubt</strong> - Consult your local waste management authority</li>
                  <li><strong>Report errors</strong> - Your feedback helps improve the system (use the form below)</li>
                </ul>
                <p>
                  The confidence score indicates how certain the AI is about this prediction. 
                  Scores below 70% should be treated with particular caution.
                </p>
              </div>
            </div>
            
            <div className="result-card">
              <div className="result-item">
                <span className="result-label">Detected Item:</span>
                <span className="result-value highlight">{result.class}</span>
              </div>
              
              <div className="result-item">
                <span className="result-label">Accuracy:</span>
                <div className="confidence-wrapper">
                  <span className="result-value">{(result.confidence * 100).toFixed(2)}%</span>
                  <div className="confidence-bar">
                    <div 
                      className="confidence-level" 
                      style={{ width: `${result.confidence * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <div className="metrics-grid">
                <div className="metric-item">
                  <span className="metric-label">Precision:</span>
                  <span className="metric-value">{(result.precision * 100).toFixed(2)}%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">Recall:</span>
                  <span className="metric-value">{(result.recall * 100).toFixed(2)}%</span>
                </div>
                <div className="metric-item">
                  <span className="metric-label">F1 Score:</span>
                  <span className="metric-value">{(result.f1_score * 100).toFixed(2)}%</span>
                </div>
              </div>
              
              {renderConfusionMatrix()}
              
              <div className="disposal-instructions">
                <h3>Detailed Disposal Instructions</h3>
                <ul className="instructions-list">
                  {getDisposalInstructions(result.class).map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                  ))}
                </ul>
              </div>

              {/* Reuse Ideas Section */}
              {reuseIdeas.length > 0 && (
                <div className="reuse-section">
                  <h3>Creative Reuse Ideas</h3>
                  <ul className="reuse-ideas">
                    {reuseIdeas.map((idea, index) => (
                      <li key={index} className="reuse-idea">
                        <span className="idea-bullet">•</span> {idea}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Nearby Processing Facilities with Map */}
              {disposalFacilities.length > 0 && location && (
                <div className="facilities-section">
                  <div className="facilities-header">
                    <h3>Nearby Processing Facilities</h3>
                    <div className="radius-control">
                      <label>Search Radius:</label>
                      <select 
                        onChange={(e) => setSearchRadius(Number(e.target.value))} 
                        value={searchRadius}
                      >
                        <option value="1000">1 km</option>
                        <option value="3000">3 km</option>
                        <option value="5000">5 km</option>
                        <option value="10000">10 km</option>
                        <option value="20000">20 km</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="facilities-map-container">
                    <MapContainer 
                      center={[location.latitude, location.longitude]} 
                      zoom={14} 
                      className="map"
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      
                      {/* User Location Marker */}
                      <Marker 
                        position={[location.latitude, location.longitude]} 
                        icon={userIcon}
                      >
                        <Popup>You are here</Popup>
                      </Marker>

                      {/* Search Radius Circle */}
                      <Circle 
                        center={[location.latitude, location.longitude]} 
                        radius={searchRadius} 
                        pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.05 }}
                      />

                      {/* Recycling Centers Markers */}
                      {disposalFacilities.map((facility) => (
                        <Marker 
                          key={facility.id} 
                          position={[facility.lat, facility.lon]} 
                          icon={getWasteCategoryIcon(facility.type)}
                          eventHandlers={{
                            click: () => {
                              setSelectedFacility(facility);
                            }
                          }}
                        >
                          <Popup>
                            <div>
                              <h3>{facility.name}</h3>
                              <p>Distance: {facility.distance} km</p>
                              <p>Type: {facility.type}</p>
                              <p>Materials: {facility.materials}</p>
                              <button 
                                onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${facility.lat},${facility.lon}`, '_blank')}
                                className="popup-button"
                              >
                                Get Directions
                              </button>
                            </div>
                          </Popup>
                        </Marker>
                      ))}

                      {/* Move map when clicking a center */}
                      {selectedFacility && (
                        <ChangeMapCenter 
                          center={[selectedFacility.lat, selectedFacility.lon]} 
                          zoom={16} 
                        />
                      )}
                    </MapContainer>
                  </div>
                  
                  <div className="facilities-list">
                    {disposalFacilities.map((facility) => (
                      <div 
                        key={facility.id} 
                        className={`facility-card ${selectedFacility?.id === facility.id ? "selected" : ""}`}
                        onClick={() => setSelectedFacility(facility)}
                      >
                        <div className="facility-icon">
                          {facility.type === "compost" ? <Leaf size={16} /> :
                           facility.type === "hazardous" ? <Flame size={16} /> :
                           <Recycle size={16} />}
                        </div>
                        <div className="facility-details">
                          <h4>{facility.name}</h4>
                          <p className="facility-address">
                            <MapPin size={14} /> {facility.address}
                          </p>
                          <p className="facility-distance">{facility.distance} km away</p>
                          <p className="facility-type">{facility.type}</p>
                          <button 
                            className="view-on-map-button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedFacility(facility);
                            }}
                          >
                            Show on Map
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="feedback-section">
              <label htmlFor="feedback" className="feedback-label">Your Feedback:</label>
              <textarea 
                id="feedback"
                placeholder="Share your feedback about this prediction or report incorrect results..." 
                value={feedback} 
                onChange={(e) => setFeedback(e.target.value)} 
                className="feedback-input"
              />
              
              <button 
                className={`report-btn ${reportSubmitting ? 'loading' : ''}`} 
                onClick={handleReport}
                disabled={reportSubmitting || !feedback}
              >
                {reportSubmitting ? <Loader size={20} className="spinner" /> : null}
                <span>{reportSubmitting ? "Submitting..." : "Submit Report"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Scan;