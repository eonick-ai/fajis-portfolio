import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    const containers = containerRef.current;

    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", handleClick);
        }
      });
    }

    return () => {
      containers.forEach((container) => {
        if (container) {
          container.removeEventListener("click", handleClick);
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      {/* LEFT SIDE */}
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      {/* RIGHT SIDE */}
      <div className="what-box">
        <div className="what-box-in">

          {/* Vertical border */}
          <div className="what-border2">
            <svg width="100%" height="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />

              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {/* DIGITAL MARKETING */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%" width="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />

                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>

            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>DIGITAL MARKETING</h3>

              <h4>Description</h4>

              <p>
                Driving full-funnel growth through SEO, high-converting content,
                paid acquisition, and data-backed customer journeys.
              </p>

              <h5>Skillset &amp; tools</h5>

              <div className="what-content-flex">
                <div className="what-tags">SEO &amp; Search Intent</div>
                <div className="what-tags">Content Marketing</div>
                <div className="what-tags">Google Ads</div>
                <div className="what-tags">Meta Ads</div>
                <div className="what-tags">Lead Generation</div>
                <div className="what-tags">Copywriting</div>
                <div className="what-tags">Google Analytics 4</div>
                <div className="what-tags">Search Console</div>
                <div className="what-tags">Tag Manager</div>
                <div className="what-tags">Looker Studio</div>
                <div className="what-tags">Semrush</div>
                <div className="what-tags">HubSpot</div>
              </div>

              <div className="what-arrow"></div>
            </div>
          </div>

          {/* AI & AUTOMATION */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%" width="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>

            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>AI &amp; AUTOMATION</h3>

              <h4>Description</h4>

              <p>
                Designing multi-agent marketing ecosystems and automated workflows
                using LLMs, API integrations, and human-in-the-loop orchestration.
              </p>

              <h5>Skillset &amp; tools</h5>

              <div className="what-content-flex">
                <div className="what-tags">n8n</div>
                <div className="what-tags">Zapier</div>
                <div className="what-tags">Make.com</div>
                <div className="what-tags">AI Agents</div>
                <div className="what-tags">ChatGPT &amp; Claude</div>
                <div className="what-tags">Google Gemini</div>
                <div className="what-tags">Perplexity</div>
                <div className="what-tags">Prompt Engineering</div>
                <div className="what-tags">API Integrations</div>
                <div className="what-tags">Canva</div>
              </div>

              <div className="what-arrow"></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(event: Event) {
  const container = event.currentTarget as HTMLDivElement;

  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");

  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
