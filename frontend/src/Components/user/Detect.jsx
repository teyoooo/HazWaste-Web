import React, { useState, useRef, useEffect } from "react";

export default function WasteDetection() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageURL, setImageURL] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const fileInputRef = useRef(null);
  const modalRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      uploadFile(file);
    }
  };

  // Upload and detect waste
  const uploadFile = async (file) => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:8000/detect/", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data);

      if (data.saved_image) {
        setImageURL(`http://localhost:8000${data.saved_image}`);
        setShowConfetti(true);
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Error processing the image. Please try again.");
    }
    setLoading(false);
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false);
      }
    }

    if (showModal) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showModal]);

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showModal]);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      textAlign: "center",
      minHeight: "100vh",
      backgroundColor: "#f0f8ff",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      position: "relative",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #0099ff, #0066cc)",
        borderRadius: "12px",
        padding: "15px 30px",
        marginBottom: "30px",
        width: "90%",
        maxWidth: "600px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
      }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "bold",
          margin: "0",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}>
          <span>♻️</span> HazWaste Detection
        </h1>
      </div>

      {/* Main Content Area */}
      <div style={{
        backgroundColor: "#fff",
        borderRadius: "15px",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        width: "90%",
        maxWidth: "600px",
        marginBottom: "20px",
      }}>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "15px",
        }}>
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
          
          <div style={{
            width: "100%",
            height: "250px",
            border: "2px dashed #007bff",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            cursor: "pointer",
            backgroundColor: "#f8f9fa",
            position: "relative",
          }} 
            onClick={triggerFileInput}
          >
            {selectedFile && !loading ? (
              <img 
                src={URL.createObjectURL(selectedFile)} 
                alt="Selected File" 
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  borderRadius: "8px",
                }}
              />
            ) : (
              <>
                <span style={{
                  fontSize: "40px",
                  marginBottom: "10px",
                }}>
                  {loading ? "⏳" : "📤"}
                </span>
                <span style={{
                  fontSize: "16px",
                  color: "#555",
                }}>
                  {loading ? "Processing your image..." : "Click or drag image here to upload"}
                </span>
              </>
            )}
            
            {loading && (
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(255, 255, 255, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
              }}>
                <div style={{
                  border: "6px solid #f3f3f3",
                  borderTop: "6px solid #007bff",
                  borderRadius: "50%",
                  width: "50px",
                  height: "50px",
                  animation: "spin 1s linear infinite",
                }}></div>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => selectedFile && uploadFile(selectedFile)}
            disabled={!selectedFile || loading}
            style={{
              padding: "12px 25px",
              fontSize: "18px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: !selectedFile || loading ? "#cccccc" : "#007bff",
              color: "white",
              cursor: !selectedFile || loading ? "not-allowed" : "pointer",
              transition: "0.3s",
              width: "80%",
              fontWeight: "bold",
              boxShadow: !selectedFile || loading ? "none" : "0 2px 5px rgba(0, 0, 0, 0.2)",
            }}
          >
            {loading ? "⏳ Processing..." : "🔍 Detect Waste"}
          </button>
        </div>
      </div>

      {/* Modal Results Section */}
      {showModal && result && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px",
        }}>
          <div 
            ref={modalRef}
            style={{
              backgroundColor: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 4px 24px rgba(0, 0, 0, 0.3)",
              maxWidth: "600px",
              width: "90%",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
              animation: "modalFadeIn 0.3s ease-out",
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                backgroundColor: "#f0f0f0",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              ✕
            </button>

            {/* Confetti Animation */}
            {showConfetti && (
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 5,
              }}>
                {[...Array(30)].map((_, i) => (
                  <div key={i} style={{
                    position: "absolute",
                    width: "10px",
                    height: "10px",
                    background: `${['#00b894', '#00cec9', '#0984e3', '#6c5ce7', '#fdcb6e'][Math.floor(Math.random() * 5)]}`,
                    borderRadius: `${Math.random() > 0.5 ? '50%' : '0'}`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animation: `fall ${Math.random() * 2 + 1}s ease-in`,
                    animationFillMode: "both",
                    opacity: 0,
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }} />
                ))}
              </div>
            )}

            <h2 style={{
              fontSize: "24px",
              fontWeight: "bold",
              marginBottom: "20px",
              color: "#007bff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}>
              <span>🧐</span> Detection Results
            </h2>

            {/* Explanation Section */}
            <div style={{
              backgroundColor: "#f0f7ff",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "20px",
              borderLeft: "5px solid #007bff",
            }}>
              <h3 style={{
                margin: "0 0 10px 0",
                color: "#007bff",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "18px",
              }}>
                <span>ℹ️</span> Understanding Your Results
              </h3>
              <p style={{ 
                margin: "0", 
                textAlign: "left", 
                fontSize: "14px",
                lineHeight: "1.5",
              }}>
                Our AI has analyzed your image and categorized the detected items into three waste types:
                <strong> Recyclable</strong> (blue), <strong>Organic</strong> (green), and <strong>Hazardous</strong> (red).
                Each category has specific disposal methods to ensure proper waste management and environmental protection.
                Please review the detected items and follow the recommended disposal tips below.
              </p>
            </div>

            {/* Processed Image */}
            {imageURL && (
              <div style={{
                marginBottom: "20px",
                textAlign: "center",
              }}>
                <img 
                  src={imageURL} 
                  alt="Detection Result" 
                  style={{
                    width: "100%",
                    maxWidth: "500px",
                    borderRadius: "10px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
                  }}
                />
              </div>
            )}

            {/* Detected Objects */}
            <div style={{
              marginTop: "20px",
              backgroundColor: "#f8f9fa",
              borderRadius: "10px",
              padding: "15px",
            }}>
              <h3 style={{
                fontSize: "18px",
                fontWeight: "bold",
                marginBottom: "15px",
                color: "#333",
                textAlign: "center",
              }}>
                🗑️ Detected Waste Items:
              </h3>
              
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "15px",
              }}>
                {/* Recyclable Items */}
                <div style={{
                  padding: "10px 15px",
                  backgroundColor: "#e3f2fd",
                  borderRadius: "8px",
                  border: "1px solid #bbdefb",
                }}>
                  <p style={{
                    margin: "0",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <span style={{ fontSize: "20px" }}>♻️</span>
                    <strong style={{ color: "#0277bd" }}>Recyclable:</strong> 
                    <span>{result.recyclable?.join(", ") || "None"}</span>
                  </p>
                </div>
                
                {/* Organic Items */}
                <div style={{
                  padding: "10px 15px",
                  backgroundColor: "#e8f5e9",
                  borderRadius: "8px",
                  border: "1px solid #c8e6c9",
                }}>
                  <p style={{
                    margin: "0",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <span style={{ fontSize: "20px" }}>🍃</span>
                    <strong style={{ color: "#2e7d32" }}>Organic:</strong> 
                    <span>{result.non_recyclable?.join(", ") || "None"}</span>
                  </p>
                </div>
                
                {/* Hazardous Items */}
                <div style={{
                  padding: "10px 15px",
                  backgroundColor: "#ffebee",
                  borderRadius: "8px",
                  border: "1px solid #ffcdd2",
                }}>
                  <p style={{
                    margin: "0",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}>
                    <span style={{ fontSize: "20px" }}>☠️</span>
                    <strong style={{ color: "#c62828" }}>Hazardous:</strong> 
                    <span>{result.hazardous?.join(", ") || "None"}</span>
                  </p>
                </div>
              </div>
            </div>
            
            {/* Disposal Suggestions */}
            <div style={{
              marginTop: "20px",
              backgroundColor: "#fffde7",
              borderRadius: "10px",
              padding: "15px",
              border: "1px solid #fff9c4",
            }}>
              <h4 style={{
                fontSize: "16px",
                fontWeight: "bold",
                margin: "0 0 10px 0",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}>
                <span>💡</span> Disposal Tips:
              </h4>
              <ul style={{
                margin: "0",
                paddingLeft: "25px",
                textAlign: "left",
              }}>
                {result.recyclable?.length > 0 && (
                  <li style={{ marginBottom: "5px" }}>Place recyclable items in blue recycling bin</li>
                )}
                {result.non_recyclable?.length > 0 && (
                  <li style={{ marginBottom: "5px" }}>Organic waste can go in compost or green bin</li>
                )}
                {result.hazardous?.length > 0 && (
                  <>
                    <li style={{ marginBottom: "5px" }}>Hazardous materials need special disposal at collection centers</li>
                    <li style={{ marginBottom: "5px" }}>Do not mix hazardous waste with regular trash</li>
                    <li style={{ marginBottom: "5px" }}>Check local regulations for hazardous waste disposal</li>
                  </>
                )}
                <li style={{ marginBottom: "5px" }}>When in doubt, contact your local waste management authority</li>
              </ul>
            </div>
            
            {/* Additional Information */}
            <div style={{
              marginTop: "20px",
              backgroundColor: "#f5f5f5",
              borderRadius: "10px",
              padding: "15px",
              fontSize: "13px",
              textAlign: "left",
            }}>
              <p style={{ margin: "0" }}>
                <strong>Note:</strong> The accuracy of detection depends on image quality and waste visibility. 
                For mixed waste items, please separate them according to their categories before disposal.
              </p>
            </div>
            
            {/* Action Buttons */}
            <div style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              marginTop: "20px",
            }}>
              <button 
                onClick={() => {
                  setShowModal(false);
                }}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#f0f0f0",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "500",
                }}
              >
                Close
              </button>
              
              <button 
                onClick={() => {
                  setResult(null);
                  setSelectedFile(null);
                  setImageURL(null);
                  setShowModal(false);
                }}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "500",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <span>🔄</span> New Detection
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes fall {
            0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
          }
          
          @keyframes modalFadeIn {
            0% { transform: translateY(20px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
        `
      }} />
    </div>
  );
}