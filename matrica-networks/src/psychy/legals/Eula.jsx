import React, { useState } from "react";
import "./Eula.css";

const eulaData = {
    header: {
        title: "End-User Licence Agreement (EULA)",
        details: [
            { label: "Effective Date", value: "October 24, 2025" },
            {
                label: "Publisher",
                value: "Matrica Networks – for the Psychy Linux distribution",
            },
            { label: "Jurisdiction", value: "Bangalore, Karnataka, India" },
        ],
    },
    navLinks: [
        { text: "Home", href: "/psychy" },
        { text: "Privacy Policy", href: "/legals/privacypolicy" },
        { text: "ToS", href: "/legals/tos" },
        { text: "Security", href: "/legals/securitypolicy" },
        { text: "Data Retention", href: "/legals/dataretension" },
        { text: "Trademark", href: "/legals/trademark" },
        { text: "Cookie Policy", href: "/legals/cookiepolicy" },
        { text: "Support", href: "/legals/updateandsupport" },
        { text: "Contact", href: "/contact" },
    ],
    sections: [
        {
            title: "Licence Grant",
            content: (
                <>
                    <p>
                        a. <strong>Open-source components</strong> – governed by their
                        original licences (GPL-2.0, GPL-3.0, LGPL, MIT, BSD, Apache-2.0,
                        etc.). Nothing here restricts your rights under those licences.
                    </p>
                    <p>
                        b. <strong>Proprietary elements</strong> – (i) trademarks, logos,
                        boot-splash, wallpaper, update client configuration, and (ii) cloud
                        services accessed through the OS are licensed under the terms below.
                    </p>
                </>
            ),
        },
        {
            title: "Permitted Use",
            content: (
                <p>
                    You may install, run and redistribute exact, unmodified ISO images
                    free of charge for personal or commercial use. Redistribution of
                    modified versions must remove SHORT-NAME trademarks unless you obtain
                    a written trademark licence.
                </p>
            ),
        },
        {
            title: "Restrictions",
            content: (
                <ul>
                    <li>
                        Do not reverse-engineer the update service API to build a competing
                        infrastructure.
                    </li>
                    <li>
                        Do not use trademarks in a way implying endorsement without
                        permission.
                    </li>
                    <li>
                        Do not use the OS for unlawful purposes or in violation of
                        export-control laws.
                    </li>
                </ul>
            ),
        },
        {
            title: "Ownership",
            content: (
                <p>
                    Matrica Networks retains all rights to trademarks and the update
                    service. All other software remains with its respective copyright
                    holders.
                </p>
            ),
        },
        {
            title: "Registration & Accounts",
            content: (
                <p>
                    Creating a SHORT-NAME ID is optional. If you do, you must provide
                    accurate information and keep credentials confidential.
                </p>
            ),
        },
        {
            title: "Updates & Telemetry",
            content: (
                <p>
                    Updates are delivered via HTTPS and signed with our ED25519 key.
                    Optional telemetry is OFF by default; enabling it constitutes consent
                    to our Privacy Policy.
                </p>
            ),
        },
        {
            title: "Support",
            content: (
                <p>
                    Community support is free. Professional support may require payment
                    and is subject to the Update & Support Policy.
                </p>
            ),
        },
        {
            title: "Disclaimer of Warranty",
            content: (
                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE SOFTWARE IS PROVIDED “AS
                    IS” WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
                    NOT LIMITED TO MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
                    NON-INFRINGEMENT.
                </p>
            ),
        },
        {
            title: "Limitation of Liability",
            content: (
                <p>
                    IN NO EVENT SHALL SHORT-NAME, ITS CONTRIBUTORS OR LICENSORS BE LIABLE
                    FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY OR
                    CONSEQUENTIAL DAMAGES, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH
                    DAMAGE. For paid services, liability is limited to the amount paid in
                    the 12 months preceding the claim.
                </p>
            ),
        },
        {
            title: "Indemnification",
            content: (
                <p>
                    You agree to indemnify and hold harmless SHORT-NAME from any
                    third-party claim arising from your modifications or misuse.
                </p>
            ),
        },
        {
            title: "Termination",
            content: (
                <p>
                    This licence terminates automatically upon breach of sections 3 or 10.
                    Upon termination, you must stop using trademarks and delete any
                    proprietary update credentials.
                </p>
            ),
        },
        {
            title: "Governing Law & Forum",
            content: (
                <>
                    <ul>
                        <li>
                            <strong>India:</strong> Governed by Indian law, jurisdiction at
                            Bangalore, Karnataka.
                        </li>
                        <li>
                            <strong>EU/EEA:</strong> Additional consumer protections apply;
                            disputes may be filed in local courts.
                        </li>
                        <li>
                            <strong>US/Canada:</strong> Governed by the laws of California,
                            USA, excluding conflict-of-laws principles.
                        </li>
                    </ul>
                    <p>
                        The UN Convention on Contracts for the International Sale of Goods
                        is excluded.
                    </p>
                </>
            ),
        },
        {
            title: "Export Controls",
            content: (
                <p>
                    The OS may contain cryptographic software subject to US EAR and EU
                    dual-use regulations. You represent that you are not located in any
                    embargoed country (Crimea, Cuba, Iran, North Korea, Syria) nor on any
                    denied-party list.
                </p>
            ),
        },
        {
            title: "Entire Agreement",
            content: (
                <>
                    <p>
                        This EULA supersedes prior agreements, oral or written. If any
                        clause is held invalid, the remainder shall remain effective.
                    </p>
                    <p>
                        <strong>Acceptance:</strong> By clicking “Install”, booting the live
                        image, or typing{" "}
                        <code>sudo apt install short-name-desktop</code>, you agree to this
                        EULA.
                    </p>
                </>
            ),
        },
    ],
    footer: { content: "© 2025 Matrica Networks. All rights reserved." },
};

const EulaPolicy = () => {
    const [collapsedSections, setCollapsedSections] = useState(
        new Array(eulaData.sections.length).fill(true)
    );

    const toggleSection = (index) => {
        setCollapsedSections((prev) => {
            const updated = [...prev];
            updated[index] = !updated[index];
            return updated;
        });
    };

    return (
        <div className="policy-body">
            <div className="eula-container">
                <nav className="eula-nav">
                    {eulaData.navLinks.map((link, idx) => (
                        <a key={idx} href={link.href}>
                            {link.text}
                        </a>
                    ))}
                </nav>

                <header className="eula-header">
                    <h1>{eulaData.header.title}</h1>
                    {eulaData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {eulaData.sections.map((section, i) => (
                    <section
                        key={i}
                        className={`eula-section ${collapsedSections[i] ? "collapsed" : ""}`}
                    >
                        <h2 onClick={() => toggleSection(i)}>{section.title}</h2>
                        <div className="content">{section.content}</div>
                    </section>
                ))}

                <footer className="eula-footer">
                    <p>{eulaData.footer.content}</p>
                </footer>
            </div>
        </div>
    );
};

export default EulaPolicy;
