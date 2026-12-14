import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { TbDownload } from "react-icons/tb";
import { revealOnScroll } from "./utils/useAnimations";
import "./styles/Contact.css";

const Contact = () => {
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = contactRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      revealOnScroll(".contact-container > h3", root, {
        y: 36,
        duration: 0.8,
        start: "top 88%",
      });
      revealOnScroll(".contact-box", ".contact-flex", {
        y: 32,
        duration: 0.75,
        stagger: 0.1,
        start: "top 88%",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="contact-section section-container" id="contact" ref={contactRef}>
      <div className="contact-container">
        <h3>Contact</h3>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email &amp; Location</h4>

            <p>
              <a
                href="mailto:fajis.marketing@gmail.com"
                data-cursor="disable"
              >
                fajis.marketing@gmail.com
              </a>
            </p>
            <p style={{ marginTop: "10px", color: "#94a3b8", fontSize: "14px" }}>
              Kottakkal, Kerala, India
            </p>
          </div>

          <div className="contact-box">
            <h4>Connect</h4>

            <a
              href="tel:+919495610213"
              data-cursor="disable"
              className="contact-social"
            >
              +91 9495610213 <MdArrowOutward />
            </a>

            <a
              href="https://wa.me/917356707003"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
          </div>

          <div className="contact-box">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-resume"
            >
              <TbDownload /> Download Resume
            </a>
          </div>

          <div className="contact-box">
            <h2>
              Portfolio for <span>Fajis N</span>
            </h2>

            <h5>
              <MdCopyright /> 2026 Fajis N. AI-Powered Digital Marketing Specialist.
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
