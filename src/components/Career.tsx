import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Technical <span>Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology in ECE</h4>
                <h5>Narula Institute of Technology</h5>
              </div>
              <h3>2024- 2027</h3>
            </div>
            <p>
              CGPA: 7.92
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Diploma in ETCE</h4>
                <h5>Narula Institute of Technology</h5>
              </div>
              <h3>2021- 2024</h3>
            </div>
            <p>
              CGPA: 8.8
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary</h4>
                <h5>Hindu School</h5>
              </div>
              <h3>2011- 2021</h3>
            </div>
            <p>
              Score: 79.57%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
