import React, { useEffect, useState } from "react";
import "./privacypolicy.css";

const privacyPolicyData = {
    header: {
        title: "Privacy Policy",
        details: [
            { label: "Effective", value: "October 24, 2025" },
            { label: "Last Updated", value: "October 24, 2025" },
            { label: "Jurisdiction of Publication", value: "India" },
            {
                label: "Published by",
                value:
                    "Matrica Networks (“we”, “us”, “Matrica Networks”, “Psychy Linux”)",
            },
            {
                label: "Registered Office",
                value: "#259 1st Cross, Bangalore 560070, KA, India",
            },
            {
                label: "Data Protection Officer (DPO)",
                value: (
                    <>
                        <a href="mailto:dpo@matricanetworks.com">dpo@matricanetworks.com</a>{" "}
                        (also reachable through our{" "}
                        <a href="https://matricanetworks.com/contact">Contact form</a>)
                    </>
                ),
            },
        ],
    },
    navLinks: [
        { text: "Home", href: "/psychy" },
        { text: "EULA", href: "/legals/eula" },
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
            title: "Scope",
            content: (
                <>
                    <p>
                        This Policy explains how we collect, use, disclose, and safeguard
                        Personal Data when you:
                    </p>
                    <ul>
                        <li>Download, install, or update SHORT-NAME OS;</li>
                        <li>Create a SHORT-NAME ID / support portal account;</li>
                        <li>Enable optional telemetry / crash reports;</li>
                        <li>Purchase support or hardware bundles;</li>
                        <li>
                            Browse{" "}
                            <a href="https://matricanetworks.com/psychy">
                                https://matricanetworks.com/psychy
                            </a>
                            .
                        </li>
                    </ul>
                </>
            ),
        },
        {
            title: "Cookies & Tracking",
            content: (
                <p>
                    See our stand-alone{" "}
                    <a href="https://matricanetworks.com/cookie-policy">
                        Cookie Policy
                    </a>
                    . No third-party ad trackers are used inside the OS.
                </p>
            ),
        },
    ],
    footer: {
        content: (
            <p>
                For any questions or concerns, contact our Data Protection Officer at{" "}
                <a href="mailto:dpo@matricanetworks.com">dpo@matricanetworks.com</a>.
            </p>
        ),
    },
};

export default function PrivacyPolicy() {
    const [collapsedSections, setCollapsedSections] = useState({});

    const toggleSection = (i) => {
        setCollapsedSections((prev) => ({ ...prev, [i]: !prev[i] }));
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="policy-body">
            <div className="privacy-container">
                <nav className="privacy-nav">
                    {privacyPolicyData.navLinks.map((link, i) => (
                        <a key={i} href={link.href}>
                            {link.text}
                        </a>
                    ))}
                </nav>

                <header className="privacy-header">
                    <h1>{privacyPolicyData.header.title}</h1>
                    {privacyPolicyData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {privacyPolicyData.sections.map((section, i) => (
                    <section
                        key={i}
                        className={`privacy-section ${collapsedSections[i] ? "collapsed" : ""
                            }`}
                    >
                        <h2 onClick={() => toggleSection(i)}>{section.title}</h2>
                        <div className="content">{section.content}</div>
                    </section>
                ))}

                <footer className="privacy-footer">{privacyPolicyData.footer.content}</footer>
            </div>
        </div>
    );
}
