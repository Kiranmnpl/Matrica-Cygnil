import React, { useState } from "react";
import "./updateandsupport.css";

const supportData = {
    header: {
        title: "Update & Support Policy",
        intro: "This policy defines release cycles, support scope, and service tiers for Psychy Linux.",
        details: [
            { label: "Effective Date", value: "October 29, 2025" },
            { label: "Publisher", value: "Matrica Networks" },
        ],
    },
    navLinks: [
        { text: "Home", href: "/psychy" },
        { text: "EULA", href: "/legals/eula" },
        { text: "ToS", href: "/legals/tos" },
        { text: "Security", href: "/legals/securitypolicy" },
        { text: "Privacy", href: "/legals/privacypolicy" },
        { text: "Data Retention", href: "/legals/dataretension" },
        { text: "Cookie Policy", href: "/legals/cookiepolicy" },
        { text: "Trademark", href: "/legals/trademark" },
        { text: "Contact", href: "/contact" },
    ],
    sections: [
        {
            title: "1. Release Model",
            content: (
                <ul>
                    <li><strong>LTS (Long-Term Support)</strong> – every 2 years, 5 years of security updates, extendable to 7 years with paid “ESM” token.</li>
                    <li><strong>Regular</strong> – every 6 months, 9 months support.</li>
                    <li><strong>Rolling</strong> – continuous, best-effort, no guaranteed stability.</li>
                </ul>
            ),
        },
        {
            title: "2. What is Supported",
            content: (
                <ul>
                    <li>Packages in the “main” repository compiled by our build farm.</li>
                    <li>Kernel flavours: generic, low-latency, oem-22.04.</li>
                    <li>Proprietary drivers (NVIDIA, Broadcom) only if bundled in “restricted” component.</li>
                </ul>
            ),
        },
        {
            title: "3. What is NOT Supported",
            content: (
                <ul>
                    <li>Snap/Flatpak/PPA packages.</li>
                    <li>Third-party kernel modules you compile yourself.</li>
                    <li>Hardware older than 10 years (best-effort only).</li>
                </ul>
            ),
        },
        {
            title: "4. Update Channels",
            content: (
                <ul>
                    <li><strong>Stable</strong> – default, tested 2 weeks.</li>
                    <li><strong>Updates</strong> – immediate security fixes.</li>
                    <li><strong>Proposed</strong> – beta, for testers.<br /><em>Switched via Software Sources GUI.</em></li>
                </ul>
            ),
        },
        {
            title: "5. End-of-Life Dates",
            content: (
                <table>
                    <thead>
                        <tr><th>Version</th><th>Release</th><th>Standard EOL</th><th>Paid ESM EOL</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>24.04 LTS</td><td>Apr 2024</td><td>Apr 2029</td><td>Apr 2031</td></tr>
                        <tr><td>24.10</td><td>Oct 2024</td><td>Jul 2025</td><td>–</td></tr>
                    </tbody>
                </table>
            ),
        },
        {
            title: "6. Support Tiers",
            content: (
                <table>
                    <thead>
                        <tr><th>Tier</th><th>Price (INR)</th><th>SLA</th><th>Hours</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Community</td><td>Free</td><td>Best effort</td><td>Forum</td></tr>
                        <tr><td>Standard</td><td>₹3,000 / seat / yr</td><td>48 h</td><td>Business hours</td></tr>
                        <tr><td>Premium</td><td>₹12,000 / seat / yr</td><td>8 h</td><td>24×7</td></tr>
                    </tbody>
                </table>
            ),
        },
        {
            title: "7. Hardware Certification",
            content: <p>We maintain a certified hardware list. OEMs can apply for certification; fee <strong>₹50,000 per model</strong>.</p>,
        },
        {
            title: "8. Legacy Kernel ABI",
            content: <p>LTS releases maintain stable kABI for 2 years, allowing out-of-tree drivers to rebuild without recompilation.</p>,
        },
        {
            title: "9. Withdrawal of Updates",
            content: <p>We may cease serving updates to users who repeatedly violate the EULA or fail to pay outstanding invoices after <strong>30 days’ notice</strong>.</p>,
        },
    ],
    footer: { content: "© 2025 Matrica Networks. All rights reserved." },
};

const UpdateSupportPolicy = () => {
    const [openSections, setOpenSections] = useState([]);

    const toggleSection = (index) => {
        setOpenSections((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    return (
        <div className="policy-body">
            <div className="support-container">
                <nav className="support-nav">
                    {supportData.navLinks.map((link, i) => (
                        <a key={i} href={link.href}>{link.text}</a>
                    ))}
                </nav>

                <header className="support-header">
                    <h1>{supportData.header.title}</h1>
                    <p>{supportData.header.intro}</p>
                    {supportData.header.details.map((d, i) => (
                        <p key={i}><strong>{d.label}:</strong> {d.value}</p>
                    ))}
                </header>

                {supportData.sections.map((sec, i) => (
                    <section
                        key={i}
                        className={`support-section ${openSections.includes(i) ? "open" : "collapsed"}`}
                        onClick={() => toggleSection(i)}
                    >
                        <h2>{sec.title}</h2>
                        <div className="support-content">{sec.content}</div>
                    </section>
                ))}

                <footer className="support-footer">
                    <p>{supportData.footer.content}</p>
                </footer>
            </div>
        </div>
    );
};

export default UpdateSupportPolicy;
