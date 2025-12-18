import React, { useEffect, useState } from "react";
import "./securitypolicy.css";

const SecurityPolicy = () => {
    const [collapsedSections, setCollapsedSections] = useState([]);

    const securityData = {
        header: {
            title: "Security Policy",
            intro:
                "This policy outlines Matrica Networks' security practices for Psychy Linux and related infrastructure.",
            triage:
                "CVE triage mailbox: <strong>security@matricanetworks.com</strong> (PGP: 0x(to be generated))",
            details: [
                { label: "Effective Date", value: "October 29, 2025" },
                {
                    label: "Scope",
                    value: "Psychy OS, repositories, web portals, cloud services",
                },
            ],
        },
        navLinks: [
            { text: "Home", href: "/psychy" },
            { text: "EULA", href: "/legals/eula" },
            { text: "ToS", href: "/legals/tos" },
            { text: "Privacy", href: "/legals/privacypolicy" },
            { text: "Data Retention", href: "/legals/dataretension" },
            { text: "Trademark", href: "/legals/trademark" },
            { text: "Cookie Policy", href: "/legals/cookiepolicy" },
            { text: "Support", href: "/legals/updateandsupport" },
            { text: "Contact", href: "/contact" },
        ],
        sections: [
            {
                title: "1. Scope",
                content: `
          <p>This policy covers:</p>
          <ul>
            <li>Psychy OS repositories and ISO images</li>
            <li>Update signing infrastructure</li>
            <li>Web portals (forums, bug tracker, download CDN)</li>
            <li>Cloud build farm</li>
            <li>Optional telemetry endpoint</li>
          </ul>`,
            },
            {
                title: "2. Secure Development",
                content: `
          <ul>
            <li>All commits signed with GPG.</li>
            <li>Mandatory code review via GitLab MR.</li>
            <li>SAST (Semgrep) and dependency scanning (Dependabot) on every MR.</li>
            <li>Reproducible builds enabled for core packages; build hashes published.</li>
          </ul>`,
            },
            {
                title: "3. Cryptography",
                content: `
          <ul>
            <li>SHA-256 checksums and ED25519 detached signatures for every package and ISO.</li>
            <li>Public key rotated every 24 months; old key revoked in keyserver network.</li>
            <li>TLS 1.3 minimum for all web endpoints; HSTS preload enabled.</li>
          </ul>`,
            },
            {
                title: "4. Vulnerability Management",
                content: `
          <ul>
            <li>CVE feed imported daily from NVD.</li>
            <li><strong>Critical (CVSS ≥ 9.0)</strong> – target patch within 24h.</li>
            <li><strong>High (7.0–8.9)</strong> – 72h.</li>
            <li><strong>Medium/Low</strong> – next routine weekly update cycle.</li>
          </ul>`,
            },
        ],
        footer: {
            content: `<p>Copyright 2025 Matrica Networks. All rights reserved.</p>`,
        },
    };

    const toggleSection = (index) => {
        setCollapsedSections((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    return (
        <div className="policy-body">

            <div className="security-container">
                <nav className="security-nav">
                    {securityData.navLinks.map((link, i) => (
                        <a key={i} href={link.href}>
                            {link.text}
                        </a>
                    ))}
                </nav>

                <header className="security-header">
                    <h1>{securityData.header.title}</h1>
                    <p>{securityData.header.intro}</p>
                    <div
                        className="security-highlight"
                        dangerouslySetInnerHTML={{ __html: securityData.header.triage }}
                    />
                    {securityData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {securityData.sections.map((sec, i) => (
                    <section
                        key={i}
                        className={`security-section ${collapsedSections.includes(i) ? "collapsed" : ""
                            }`}
                    >
                        <h2 onClick={() => toggleSection(i)}>{sec.title}</h2>
                        <div
                            className="content"
                            dangerouslySetInnerHTML={{ __html: sec.content }}
                        />
                    </section>
                ))}

                <footer
                    className="security-footer"
                    dangerouslySetInnerHTML={{ __html: securityData.footer.content }}
                />
            </div>
        </div>
    );
};

export default SecurityPolicy;
