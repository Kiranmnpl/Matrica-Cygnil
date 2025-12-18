import React, { useState } from "react";
import "./cookiepolicy.css";
import { Link } from "react-router-dom";

const CookiePolicy = () => {
    const sections = [
        {
            title: "1. What is a Cookie?",
            content:
                "<p>Small text file placed by your browser. Also covers <strong>localStorage</strong>, <strong>sessionStorage</strong>, and tracking <strong>pixels</strong>.</p>",
        },
        {
            title: "2. Categories We Use",
            content: `
        <ul>
          <li><strong>Strictly Necessary</strong> – session cookie for login cart; <em>cannot be disabled</em>.</li>
          <li><strong>Functional</strong> – remember dark-mode preference.</li>
          <li><strong>Analytics</strong> – <strong>Plausible</strong> self-hosted, no cross-site tracking.</li>
          <li><strong>Marketing</strong> – <strong>none</strong> (we do not run ad campaigns).</li>
        </ul>
      `,
        },
        {
            title: "3. Third-party Cookies",
            content:
                '<p>YouTube embeds in our tutorial pages may set cookies <strong>once you press play</strong>; we use <code>youtube-nocookie.com</code> domain to delay this until interaction.</p>',
        },
        {
            title: "4. Consent Mechanism",
            content: `
        <p>Cookie banner appears for non-essential cookies.</p>
        <ul>
          <li><strong>EEA/UK users:</strong> Must <strong>opt-in</strong>.</li>
          <li><strong>Other regions:</strong> Can <strong>opt-out</strong> via footer link.</li>
        </ul>
      `,
        },
        {
            title: "5. Retention",
            content: `
        <ul>
          <li><strong>Functional cookies:</strong> 12 months</li>
          <li><strong>Analytics:</strong> 24 months</li>
          <li><strong>Necessary:</strong> duration of session</li>
        </ul>
      `,
        },
        {
            title: "Browser Controls",
            content: `
        <p>Links to instructions for:</p>
        <ul>
          <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Chrome</a></li>
          <li><a href="https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored" target="_blank" rel="noopener noreferrer">Firefox</a></li>
          <li><a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
          <li><a href="https://support.microsoft.com/en-us/topic/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer">Edge</a></li>
        </ul>
      `,
        },
    ];

    // Start all sections collapsed (matches original behaviour)
    const initialCollapsed = Object.fromEntries(sections.map((_, i) => [i, true]));
    const [collapsed, setCollapsed] = useState(initialCollapsed);

    const toggle = (i) =>
        setCollapsed((prev) => ({ ...prev, [i]: !prev[i] }));

    return (
        <div className="policy-body">
            <div className="cookie-container">
                {/* NAV */}
                <nav className="cookie-nav" aria-label="Legal navigation">
                    <a href="/psychy">Home</a>
                    <a href="/legals/privacypolicy">Privacy</a>
                    <a href="/legals/eula">EULA</a>
                    <a href="/legals/tos">ToS</a>
                    <a href="/legals/securitypolicy">Security</a>
                    <a href="/legals/dataretension">Data Retention</a>
                    <a href="/legals/trademark">Trademark</a>
                    <a href="/legals/updateandsupport">Support</a>
                    <Link to="/contact">Contact</Link>
                </nav>

                {/* HEADER */}
                <header className="cookie-header">
                    <h1>Cookie Policy</h1>
                    <p>
                        This policy explains how Matrica Networks uses cookies and similar
                        technologies on our websites and services.
                    </p>
                    <p>
                        <strong>Effective Date:</strong> October 29, 2025
                    </p>
                    <p>
                        <strong>Applies To:</strong> All Matrica Networks web properties
                    </p>
                </header>

                {/* SECTIONS */}
                {sections.map((sec, i) => {
                    const isCollapsed = !!collapsed[i];
                    return (
                        <section
                            key={i}
                            className={`cookie-section ${isCollapsed ? "collapsed" : ""}`}
                            aria-expanded={!isCollapsed}
                        >
                            {/* clickable heading that toggles collapse */}
                            <h2
                                role="button"
                                tabIndex={0}
                                onClick={() => toggle(i)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        toggle(i);
                                    }
                                }}
                            >
                                {sec.title}
                            </h2>

                            {/* content inserted as HTML to preserve lists/markup */}
                            <div
                                className="content cookie-content"
                                dangerouslySetInnerHTML={{ __html: sec.content }}
                            />
                        </section>
                    );
                })}

                {/* FOOTER */}
                <footer className="cookie-footer">
                    <p>Copyright 2025 Matrica Networks. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
};

export default CookiePolicy;
