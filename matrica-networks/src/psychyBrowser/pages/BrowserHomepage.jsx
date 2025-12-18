import React, { useEffect } from 'react'
import "./BrowserHomepage.css"
import BrowserHeader from '../components/BrowserHeader.jsx';
import BrowserFooter from '../components/BrowserFooter.jsx';
import GlobeBrowser from '../components/GlobeBrowser.jsx';

const BrowserHomepage = () => {
  useEffect(() => {
    document.title = "Browser | Matrica Networks";

    const favicon = document.querySelector("link[rel~='icon']");
    if (favicon) {
      favicon.href = "/SS.svg";
    } else {
      const newFavicon = document.createElement("link");
      newFavicon.rel = "icon";
      newFavicon.href = "/SS.svg";
      document.head.appendChild(newFavicon);
    }
  }, []);

  return (
    <main className="browser-homepage">
      <BrowserHeader />
      <GlobeBrowser />

      <section className="browser-hero">

        <div className="browser-hero-container">

          <h1 className="browser-hero-title">
            Private. Secure.<br />Superfast.
          </h1>

          <p className="browser-hero-description">
            We believe it shouldn't cost you your privacy to browse the internet. That's why we've
            built <span className="browser-highlight">a browser that respects your privacy, protects your personal data</span>, and is designed to
            upgrade the way you work online.
          </p>

          <button className="browser-hero-download-btn">Download</button>

          <a href="#platforms" className="browser-platform-link">
            Need PsychyBrowser for other platforms?
          </a>
        </div>
      </section>

      <section id="privacy" className="browser-protection-section">
        <div className="browser-protection-container">
          <div className="browser-protection-content">
            <h2 className="browser-protection-title">
              Utmost protection<br />
              while browsing<br />
              the web
            </h2>

            <p className="browser-protection-description">
              You wouldn't let other companies track your activities<br />
              in real life. Shouldn't it be the same online? With<br />
              blocked tracking, zero browser monitoring, and a<br />
              multi-tier ad blocker, <span className="browser-highlight">PsychyBrowser protects you from privacy<br />
                abuse and high-risk cybersecurity threats.</span>
            </p>

            <a href="#learn-more" className="browser-learn-more-link">
              Here's how PsychyBrowser protects your privacy →
            </a>
          </div>
          
          <div className="browser-features-grid">
            <div className="browser-feature-card">
              <div className="browser-feature-icon">🔐</div>
              <h3>24 hours security patch<br />policy</h3>
            </div>

            <div className="browser-feature-card">
              <div className="browser-feature-icon">📊</div>
              <h3>Anonymized statistics</h3>
            </div>

            <div className="browser-feature-card">
              <div className="browser-feature-icon">🔒</div>
              <h3>Protection against high-<br />risk cyber security threats</h3>
            </div>

            <div className="browser-feature-card">
              <div className="browser-feature-icon">💻</div>
              <h3>Auto update on all<br />platforms</h3>
            </div>

            <div className="browser-feature-card">
              <div className="browser-feature-icon">🔄</div>
              <h3>Auto reset browser IDs</h3>
            </div>

            <div className="browser-feature-card">
              <div className="browser-feature-icon">🌍</div>
              <h3>Geographical data<br />isolation</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="browser-advertisers-section">
        <div className="browser-advertisers-container">
          <h2 className="browser-advertisers-title">Advertisers' snooping, no more!</h2>

          <p className="browser-advertisers-subtitle">
            PsychyBrowser provides state-of-the-art features that ensure your personal information is kept confidential and your online footprint remains <span className="browser-highlight-red">hidden from the advertisers' prying eyes.</span>
          </p>

          <div className="browser-advertisers-grid">
            <div className="browser-advertiser-card">
              <div className="browser-card-icon">📄</div>
              <h3>No data sent to third<br />parties</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">💻</div>
              <h3>No push client channel<br />updates</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">📊</div>
              <h3>No metrics reporting</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">📡</div>
              <h3>No motion sensors</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">🔍</div>
              <h3>No third-party account<br />integration</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">⏱️</div>
              <h3>No network time tracker</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">📝</div>
              <h3>No lookalike URL<br />navigation suggestions</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">🔌</div>
              <h3>No serial API</h3>
            </div>

            <div className="browser-advertiser-card">
              <div className="browser-card-icon">🌐</div>
              <h3>No DNS prefetching</h3>
            </div>
          </div>

          <a href="#data-protection" className="browser-data-link">
            Here's how PsychyBrowser protects your data from search engines →
          </a>
        </div>
      </section>

      <section id="modes" className="browser-modes-section">
        <div className="browser-modes-container">
          <h2 className="browser-modes-title">
            One browser, multiple modes.<br />
            Choose your experience.
          </h2>

          <p className="browser-modes-subtitle">
            With <span className="browser-highlight-yellow">specialized browser modes</span>, you can put PsychyBrowser in any<br />
            <em>modus operandi</em> that suits your mission.
          </p>

          <div className="browser-modes-grid">
            <div className="browser-mode-card">
              <div className="browser-mode-browser-preview">
                <div className="browser-browser-placeholder">
                  <div className="browser-browser-header">
                    <div className="browser-browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-browser-content">
                    <div className="browser-preview-badge">💼 You're in Work mode</div>
                  </div>
                </div>
              </div>

              <div className="browser-mode-info">
                <div className="browser-mode-icon">💼 </div>
                <h3 className="browser-mode-name">Work Mode</h3>
                <p className="browser-mode-description">
                  Browsing with the Work Mode on boosts your productivity<br />
                  and helps you stay focused on the work in hand by blocking<br />
                  distracting websites.
                </p>
              </div>
            </div>

            <div className="browser-mode-card">
              <div className="browser-mode-browser-preview">
                <div className="browser-browser-placeholder">
                  <div className="browser-browser-header">
                    <div className="browser-browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-browser-content">
                    <div className="browser-preview-badge">🔧 You're in Developer mode</div>
                  </div>
                </div>
              </div>

              <div className="browser-mode-info">
                <div className="browser-mode-icon">🔧</div>
                <h3 className="browser-mode-name">Developer Mode</h3>
                <p className="browser-mode-description">
                  Designed for professional web developers and testers, PsychyBrowser's<br />
                  Developer Mode includes suggested extensions for a<br />
                  seamless browsing experience.
                </p>
              </div>
            </div>

            <div className="browser-mode-card">
              <div className="browser-mode-browser-preview">
                <div className="browser-browser-placeholder">
                  <div className="browser-browser-header">
                    <div className="browser-browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-browser-content">
                    <div className="browser-preview-badge">👤 Personal Mode</div>
                  </div>
                </div>
              </div>

              <div className="browser-mode-info">
                <div className="browser-mode-icon">👤</div>
                <h3 className="browser-mode-name">Personal Mode</h3>
                <p className="browser-mode-description">
                  This browser mode offers standard privacy functions like<br />
                  secure logins and tracking prevention to maintain your<br />
                  personal online privacy.
                </p>
              </div>
            </div>

            <div className="browser-mode-card">
              <div className="browser-mode-browser-preview">
                <div className="browser-browser-placeholder">
                  <div className="browser-browser-header">
                    <div className="browser-browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-browser-content">
                    <div className="browser-preview-badge">👶 Kids Mode</div>
                  </div>
                </div>
              </div>

              <div className="browser-mode-info">
                <div className="browser-mode-icon">👶</div>
                <h3 className="browser-mode-name">Kids Mode</h3>
                <p className="browser-mode-description">
                  The Kids Mode is a family-friendly browser mode that<br />
                  provides a safe online platform for children to browse, learn,<br />
                  and explore content online.
                </p>
              </div>
            </div>


            <div className="browser-mode-card">
              <div className="browser-mode-browser-preview">
                <div className="browser-browser-placeholder">
                  <div className="browser-browser-header">
                    <div className="browser-browser-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-browser-content">
                    <div className="browser-preview-badge">🎯 You're in Open Session mode</div>
                  </div>
                </div>
              </div>

              <div className="browser-mode-info">
                <div className="browser-mode-icon">🎯</div>
                <h3 className="browser-mode-name">Open Session Mode</h3>
                <p className="browser-mode-description">
                  With disabled Ad & tracker blockers, this mode enables<br />
                  access to all websites including zero-restriction sites without<br />
                  hindrances of UI or feature breakages (basically, when you<br />
                  want PsychyBrowser to behave like an average browser).
                </p>
              </div>
            </div>
          </div>

          <a href="#modes-learn" className="browser-modes-learn-link">
            Here's how PsychyBrowser's browser modes enhance your browsing experience →
          </a>
        </div>
      </section>

      <section id="productivity" className="browser-productivity-section">
        <div className="browser-productivity-container">
          <div className="browser-productivity-content">
            <h2 className="browser-productivity-title">
              Your current browser is<br />
              not built for productivity,<br />
              but PsychyBrowser is.
            </h2>

            <p className="browser-productivity-description">
              Tired of sluggish browsers that do little to help<br />
              you get things done? We've optimized every<br />
              aspect of PsychyBrowser to help you <span className="browser-highlight-yellow">maximize productivity,<br />
                and get more done in less time.</span>
            </p>
          </div>

          <div className="browser-productivity-visual">
            <div className="browser-visual-elements">
              <div className="browser-circle-icon">⊕</div>
              <div className="browser-browser-mockup">
                <div className="browser-mockup-window">
                  <div className="browser-window-bar">
                    <div className="browser-window-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className="browser-window-content">
                    <div className="browser-content-block browser-green"></div>
                    <div className="browser-content-block browser-yellow"></div>
                  </div>
                </div>
              </div>
              <div className="browser-sparkle-icon">✨</div>
              <div className="browser-chart-icon">📈</div>
            </div>
          </div>
        </div>
      </section>

      <section className="browser-tab-management-section">
        <div className="browser-tab-management-container">
          <div className="browser-tabs-visual">
            <div className="browser-animated-tabs">
              <div className="browser-tab-layer browser-animated-tab-1"></div>
              <div className="browser-tab-layer browser-animated-tab-2"></div>
              <div className="browser-tab-layer browser-animated-tab-3"></div>
              <div className="browser-tab-layer browser-main-tab">
                <div className="browser-tab-header">
                  <div className="browser-tab-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="browser-tab-content">
                  <div className="browser-tab-icon">📑</div>
                </div>
              </div>
            </div>
          </div>

          <div className="browser-tab-info">
            <h2 className="browser-tab-title">Tab Management</h2>
            <p className="browser-tab-description">
              PsychyBrowser helps you keep your tabs organized, block<br />
              distracting content, manage tabs, create site groups,<br />
              customize your launcher and more.
            </p>
          </div>
        </div>
      </section>

      <section className="browser-integrations-section">
        <div className="browser-integrations-container">
          <h2 className="browser-integrations-title">Seamless integrations</h2>

          <p className="browser-integrations-subtitle">
            Among other integrations, <span className="browser-highlight-cyan">PsychyBrowser is integrated with Zoho's SSO authentication system</span><br />
            that enables users to securely sign in to any Zoho application seamlessly without<br />
            having to sign in manually every single time. Also, all of PsychyBrowser's browser modes are<br />
            integrated with Zia — the AI-powered unified search system for Zoho apps.
          </p>

          <div className="browser-integrations-grid">
            <div className="browser-integration-card">
              <div className="browser-integration-icon">🗂️</div>
              <h3>Tabs manager</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">📊</div>
              <h3>Smart dashboard</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">📸</div>
              <h3>Screen capture</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">🏷️</div>
              <h3>Smart tabs grouping</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">📝</div>
              <h3>Notes</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">🔐</div>
              <h3>Password manager</h3>
            </div>

            <div className="browser-integration-card">
              <div className="browser-integration-icon">🔄</div>
              <h3>Multi-device sync</h3>
            </div>
          </div>

          <a href="#productivity-link" className="browser-productivity-link">
            How does PsychyBrowser help me work productively? →
          </a>
        </div>
      </section>

      <section className="browser-cta-section">
        <div className="browser-cta-container">
          <p className="browser-cta-intro">
            We love the internet and we want it to be a place that is<br />
            <span className="browser-highlight-cyan">safe, private, and beneficial to everyone.</span> PsychyBrowser is committed<br />
            towards data protection, transparency, control, and respect<br />
            for our users.
          </p>

          <h2 className="browser-cta-title">
            Restore privacy.<br />
            Enable security.<br />
            Improve productivity.
          </h2>

          <button className="browser-cta-download-btn">Download</button>

          <a href="#platforms-cta" className="browser-cta-platform-link">
            Need PsychyBrowser for other platforms?
          </a>
        </div>


      </section>
      <BrowserFooter />
    </main>
  );
}

export default BrowserHomepage
