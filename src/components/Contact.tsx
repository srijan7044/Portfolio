import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:offsray7044@gmail.com" data-cursor="disable">
                offsray7044@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech in ECE</p>
          </div>
          <div className="contact-box">
            <h4>Location</h4>
            <p>Kolkata</p>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Srijan Ray</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
