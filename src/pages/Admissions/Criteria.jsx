import React, { useState, useEffect } from 'react';

const Criteria = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [comingSoonText, setComingSoonText] = useState("");
  
  const fullText = "Admission Criteria";
  const comingSoonFullText = "Coming Soon";

  useEffect(() => {
    const chars = fullText.split("");
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < chars.length) {
        setDisplayedText(chars.slice(0, index + 1).join(""));
        index++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
        
        // Start typing "Coming Soon" after title is complete
        setTimeout(() => {
          const comingSoonChars = comingSoonFullText.split("");
          let comingIndex = 0;
          const comingSoonInterval = setInterval(() => {
            if (comingIndex < comingSoonChars.length) {
              setComingSoonText(comingSoonChars.slice(0, comingIndex + 1).join(""));
              comingIndex++;
            } else {
              clearInterval(comingSoonInterval);
            }
          }, 100);
        }, 500);
      }
    }, 150);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <>
      {/* ===== Page Banner ===== */}
      <section
        className="page-hero d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: "url(img/banner_images/page_banner.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "400px",
          position: "relative",
        }}
      >
        <div
          className="hero-overlay"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          }}
        ></div>
        <div
          className="container text-center"
          style={{ position: "relative", zIndex: 2 }}
        >
          <h1
            className="criteria-hero-title"
            style={{
              fontSize: "3.2rem",
              fontWeight: "600",
              color: "white",
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)",
              textAlign: "center",
            }}
          >
            {displayedText}
            {!isTypingComplete && (
              <span className="cursor" style={{ animation: "blink 1s infinite" }}>
                |
              </span>
            )}
          </h1>
        </div>
      </section>

      {/* ===== Coming Soon Section ===== */}
      <section
        className="coming-soon-section"
        style={{
          backgroundColor: "rgb(0, 24, 69)",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 20px",
        }}
      >
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "60px", flexWrap: "wrap" }}>
            <div style={{ textAlign: "center" }}>
              <h2
                className="coming-soon-title"
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "700",
                  color: "#C3AB6B",
                  marginBottom: "0",
                  letterSpacing: "2px",
                }}
              >
                {comingSoonText}
                {comingSoonText && comingSoonText.length < comingSoonFullText.length && (
                  <span className="cursor" style={{ animation: "blink 1s infinite", marginLeft: "2px" }}>
                    |
                  </span>
                )}
              </h2>
            </div>
            <div style={{ textAlign: "center" }}>
              <img 
                src="img/about/first_pic.jpg" 
                alt="TIGWS Campus" 
                style={{
                  maxWidth: "400px",
                  width: "100%",
                  height: "auto",
                  borderRadius: "10px",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @media (max-width: 768px) {
          .criteria-hero-title {
            font-size: 2.5rem !important;
          }
          .coming-soon-title {
            font-size: 2rem !important;
          }
          .coming-soon-section > .container > div {
            flex-direction: column !important;
            gap: 40px !important;
          }
        }
        
        @media (max-width: 480px) {
          .criteria-hero-title {
            font-size: 1.8rem !important;
          }
          .coming-soon-title {
            font-size: 1.5rem !important;
          }
          .coming-soon-section > .container > div {
            gap: 30px !important;
          }
        }
      `}</style>
    </>
  );
};

export default Criteria;