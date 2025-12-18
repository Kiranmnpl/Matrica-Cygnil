import React, { useState } from "react";
import "./DataRetentionPolicy.css";

const retentionData = {
    header: {
        title: "Data Retention Policy",
        intro:
            "This policy defines how long Matrica Networks retains personal data and the processes for secure deletion.",
        details: [
            { label: "Effective Date", value: "October 29, 2025" },
            { label: "Data Protection Officer (DPO)", value: "dpo@matricanetworks.com" },
        ],
    },
    navLinks: [
        { text: "Home", href: "/psychy" },
        { text: "EULA", href: "/legals/eula" },
        { text: "ToS", href: "/legals/tos" },
        { text: "Security", href: "/legals/securitypolicy" },
        { text: "Support", href: "/legals/updateandsupport" },
        { text: "Trademark", href: "/legals/trademark" },
        { text: "Cookies", href: "/legals/cookiepolicy" },
        { text: "Privacy", href: "/legals/privacypolicy" },
        { text: "Contact", href: "/contact" },
    ],
    sections: [
        {
            title: "1. Policy Statement",
            content: (
                <p>
                    We keep <strong>Personal Data</strong> no longer than necessary for the purposes
                    listed in the <em>Privacy Policy</em> and as required by applicable{" "}
                    <strong>tax</strong>, <strong>accounting</strong>, and{" "}
                    <strong>consumer-protection</strong> laws.
                </p>
            ),
        },
        {
            title: "2. Retention Schedule",
            content: (
                <table>
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Retention</th>
                            <th>Trigger Event</th>
                            <th>Legal Basis</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Account</td>
                            <td>24 months after last login</td>
                            <td>Last authentication</td>
                            <td>Legitimate interest (account reactivation)</td>
                        </tr>
                        <tr>
                            <td>Telemetry</td>
                            <td>12 months</td>
                            <td>Date of collection</td>
                            <td>Consent</td>
                        </tr>
                        <tr>
                            <td>Support tickets</td>
                            <td>36 months</td>
                            <td>Ticket closed</td>
                            <td>Contract, India Limitation Act</td>
                        </tr>
                        <tr>
                            <td>Invoices</td>
                            <td>8 years</td>
                            <td>Invoice date</td>
                            <td>Income Tax Act, 1961</td>
                        </tr>
                        <tr>
                            <td>Marketing opt-out</td>
                            <td>10 years</td>
                            <td>Unsubscribe</td>
                            <td>CAN-SPAM, CASL</td>
                        </tr>
                        <tr>
                            <td>Backup snapshots</td>
                            <td>90 days</td>
                            <td>Creation</td>
                            <td>Business continuity</td>
                        </tr>
                    </tbody>
                </table>
            ),
        },
        {
            title: "3. Deletion Process",
            content: (
                <ul>
                    <li>
                        <strong>Logical deletion</strong> (flagged) immediately.
                    </li>
                    <li>
                        <strong>Cryptographic wipe</strong> from active DB within{" "}
                        <strong>30 days</strong>.
                    </li>
                    <li>
                        <strong>Backups</strong> overwritten on rolling <strong>90-day cycle</strong>.
                    </li>
                </ul>
            ),
        },
        {
            title: "4. Exceptions",
            content: (
                <p>
                    Data may be kept longer if subject to <strong>legal hold</strong>,{" "}
                    <strong>court order</strong>, or <strong>ongoing investigation</strong>.
                </p>
            ),
        },
        {
            title: "5. Review",
            content: (
                <p>
                    The <strong>DPO</strong> audits retention periods{" "}
                    <strong>annually every January</strong>.
                </p>
            ),
        },
    ],
    footer: { content: "Copyright 2025 Matrica Networks. All rights reserved." },
};

const DataRetentionPolicy = () => {
    const [collapsedSections, setCollapsedSections] = useState(
        new Array(retentionData.sections.length).fill(true)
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
            <div className="retention-container">
                <nav className="retention-nav">
                    {retentionData.navLinks.map((link, idx) => (
                        <a key={idx} href={link.href}>
                            {link.text}
                            
                        </a>
                    ))}
                </nav>

                <header className="retention-header">
                    <h1>{retentionData.header.title}</h1>
                    <p>{retentionData.header.intro}</p>
                    {retentionData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {retentionData.sections.map((section, i) => (
                    <section
                        key={i}
                        className={`retention-section ${collapsedSections[i] ? "collapsed" : ""
                            }`}
                    >
                        <h2 onClick={() => toggleSection(i)}>{section.title}</h2>
                        <div className="content">{section.content}</div>
                    </section>
                ))}

                <footer className="retention-footer">
                    <p>{retentionData.footer.content}</p>
                </footer>
            </div>
        </div>
    );
};

export default DataRetentionPolicy;
