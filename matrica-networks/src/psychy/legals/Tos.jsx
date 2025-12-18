import React, { useState } from "react";
import "./tos.css";

const TermsOfService = () => {
    const [collapsedSections, setCollapsedSections] = useState([]);

    const tosData = {
        header: {
            title: "Terms of Service (ToS)",
            intro:
                "These Terms govern your use of https://matricanetworks.com, forums, bug tracker, cloud build service, and any other web property operated by Matrica Networks.",
            details: [
                { label: "Effective Date", value: "October 29, 2025" },
                { label: "Operator", value: "Matrica Networks" },
                { label: "Contact for Violations", value: "abuse@matricanetworks.com" },
            ],
        },
        navLinks: [
            { text: "Home", href: "/psychy" },
            { text: "Privacy", href: "/legals/privacypolicy" },
            { text: "EULA", href: "/legals/eula" },
            { text: "Security", href: "/legals/securitypolicy" },
            { text: "Data Retention", href: "/legals/dataretension" },
            { text: "Trademark", href: "/legals/trademark" },
            { text: "Cookie Policy", href: "/legals/cookiepolicy" },
            { text: "Support", href: "/legals/updateandsupport" },
            { text: "Contact", href: "/contact" },
        ],
        sections: [
            {
                title: "1. Eligibility",
                content:
                    "<p>You must be greater than or equal to 13 years old (greater than or equal to 16 in EEA) and legally capable of entering a contract.</p>",
            },
            {
                title: "2. Accounts",
                content:
                    "<p>You are responsible for maintaining the confidentiality of your credentials and for all activities that occur under your account. Notify us immediately of unauthorised use.</p>",
            },
            {
                title: "3. Acceptable Use",
                content:
                    "<ul><li>Do not upload malware, pirated software, or hate speech.</li><li>Do not scrape our package database in a way that degrades service.</li><li>Do not impersonate staff or misrepresent affiliations.</li></ul>",
            },
            {
                title: "4. User Content",
                content:
                    "<p>Anything you post to our forum or issue tracker is licensed to us under <strong>CC-BY-SA 4.0</strong> for display and archival. You retain ownership and moral rights where applicable.</p>",
            },
            {
                title: "5. Paid Services",
                content:
                    "<p>Prices are quoted in USD or INR exclusive of GST. Payments are non-refundable except where mandated by Indian consumer law or EU Directive 2011/83. Chargebacks will result in account suspension.</p>",
            },
            {
                title: "6. Suspension & Termination",
                content:
                    "<p>We may suspend accounts for 30 days for suspected breaches. Repeated breaches lead to permanent termination and IP blocking.</p>",
            },
            {
                title: "7. Third-party Links",
                content:
                    "<p>Our wiki may link to third-party PPAs; we are not responsible for their content or security.</p>",
            },
            {
                title: "8. Warranty & Liability",
                content: "<p>Same disclaimers as EULA section 8–9.</p>",
            },
            {
                title: "9. Modifications to ToS",
                content:
                    "<p>We will post changes 15 days in advance. Continued use constitutes acceptance.</p>",
            },
            {
                title: "Contact for ToS Violations",
                content: '<div class="tos-contact">abuse@matricanetworks.com</div>',
            },
        ],
        footer: {
            content: `<p>Copyright 2025 Matrica Networks. All rights reserved.</p>`,
        },
    };

    const toggleSection = (i) => {
        setCollapsedSections((prev) =>
            prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
        );
    };

    return (
        <div className="policy-body">

            <div className="tos-container">
                <nav className="tos-nav">
                    {tosData.navLinks.map((link, i) => (
                        <a key={i} href={link.href}>
                            {link.text}
                        </a>
                    ))}
                </nav>

                <header className="tos-header">
                    <h1>{tosData.header.title}</h1>
                    <p>{tosData.header.intro}</p>
                    {tosData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {tosData.sections.map((sec, i) => (
                    <section
                        key={i}
                        className={`tos-section ${collapsedSections.includes(i) ? "collapsed" : ""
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
                    className="tos-footer"
                    dangerouslySetInnerHTML={{ __html: tosData.footer.content }}
                />
            </div>
        </div>
    );
};

export default TermsOfService;
