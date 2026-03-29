import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Co-Founder</h4>
                <h5>CLOUDYNX TECHNOLOGIES</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Co-founder at CLOUDYNX TECHNOLOGIES, building MERN stack web
              applications and UI experiences.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Google Student Ambassador</h4>
                <h5>Google</h5>
              </div>
              <h3>Aug 2025–Dec 2025</h3>
            </div>
            <p>
              Selected as a Google Student Ambassador to support the student
              developer community and help drive local tech events.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
