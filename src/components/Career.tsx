import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&</span>
          <br /> education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI-Powered Marketing OS</h4>
                <h5>Personal Project — In Development</h5>
              </div>
              <h3>2026 – NOW</h3>
            </div>
            <p>
              Architecting an integrated multi-agent marketing ecosystem for agencies
              with specialized Strategy, SEO, Content, Social, Performance, Lead Gen,
              and Analytics agents connected via n8n, Zapier, and Make.com.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI &amp; Marketing Automation</h4>
                <h5>Online Professional Learning</h5>
              </div>
              <h3>MAR – MAY 2026</h3>
            </div>
            <p>
              Deep-dive training in LLMs, prompt engineering, specialized AI agents,
              multi-agent orchestration, n8n, Zapier, Make.com, and automated
              marketing workflows.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Digital Marketing</h4>
                <h5>Haris &amp; Co (HACA), Kozhikode</h5>
              </div>
              <h3>2025 – 2026</h3>
            </div>
            <p>
              Hands-on program (July 2025 – January 2026) covering SEO, content
              marketing, Google Ads, Meta Ads, social media strategy, lead generation,
              GA4, Search Console, Tag Manager, and Looker Studio.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Business Administration (BBA)</h4>
                <h5>Majlis Arts &amp; Science College, Calicut University</h5>
              </div>
              <h3>2022 – 2025</h3>
            </div>
            <p>
              Undergraduate business degree in Malappuram, Kerala, establishing strong
              foundations in marketing principles, brand positioning, consumer behavior,
              and business operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
