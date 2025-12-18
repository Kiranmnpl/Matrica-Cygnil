import React, { useState } from "react";
import "./trademark.css";

const trademarkData = {
    header: {
        title: "Trademark Policy",
        intro: "This policy governs the use of Matrica Networks' trademarks and brand assets.",
        details: [
            { label: "Effective Date", value: "October 29, 2025" },
            { label: "Owner", value: "Matrica Networks" },
            { label: "Contact", value: "trademark@matricanetworks.com" },
        ],
    },
    navLinks: [
        { text: "Home", href: "/psychy" },
        { text: "EULA", href: "/legals/eula" },
        { text: "ToS", href: "/legals/tos" },
        { text: "Security", href: "/legals/securitypolicy" },
        { text: "Support", href: "/legals/updateandsupport" },
        { text: "Privacy", href: "/legals/privacypolicy" },
        { text: "Data Retention", href: "/legals/dataretension" },
        { text: "Cookie Policy", href: "/legals/cookiepolicy" },
        { text: "Contact", href: "/contact" },
    ],
    sections: [
        {
            title: "1. Marks",
            content: `<p><strong>SHORT-NAME</strong>, the <strong>SHORT-NAME logo</strong>, “<strong>TAGLINE</strong>”, and the stylised “<strong>Mascot</strong>” are registered trademarks of <strong>YOUR COMPANY NAME</strong> in India and various other countries.</p>`,
        },
        {
            title: "2. Acceptable Use Without Permission",
            content: `
        <ul>
          <li>Truthful statements such as “I run SHORT-NAME 24.04” in blog posts.</li>
          <li>Nominative fair-use in comparative articles.</li>
          <li>Swag for personal, non-commercial use (less than or equal to 100 T-shirts).</li>
        </ul>`,
        },
        {
            title: "3. Requires Written Permission",
            content: `
        <ul>
          <li>Selling merchandise bearing the marks.</li>
          <li>Using the marks in a derivative Linux distribution name.</li>
          <li>Domain names containing “short-name” or confusingly similar.</li>
          <li>Corporate sponsorship claims.</li>
        </ul>`,
        },
        {
            title: "4. Logo Guidelines",
            content: `<p>Download the official logo kit (SVG, PNG, dark & light variants). Minimum clear-space = <strong>1 times height of the “S” glyph</strong>. Do not alter colours, rotate, or apply drop-shadows.</p>`,
        },
        {
            title: "5. Revocation",
            content: `<p>We may revoke permission if the use misleads users or tarnishes the brand.</p>`,
        },
        {
            title: "6. Contact",
            content: `<div class='contact'>trademark@matricanetworks.com</div><p>Expect response within <strong>10 business days</strong>.</p>`,
        },
    ],
    footer: { content: `<p>Copyright 2025 Matrica Networks. All rights reserved.</p>` },
};

export default function TrademarkPolicy() {
    const [openSections, setOpenSections] = useState([]);

    const toggleSection = (i) => {
        setOpenSections((prev) =>
            prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
        );
    };

    return (
        <div className="policy-body">

            <div className="trademark-container">
                <nav className="trademark-nav">
                    {trademarkData.navLinks.map((link, i) => (
                        <a key={i} href={link.href}>
                            {link.text}
                        </a>
                    ))}
                </nav>

                <header className="trademark-header">
                    <h1>{trademarkData.header.title}</h1>
                    <p>{trademarkData.header.intro}</p>
                    {trademarkData.header.details.map((d, i) => (
                        <p key={i}>
                            <strong>{d.label}:</strong> {d.value}
                        </p>
                    ))}
                </header>

                {trademarkData.sections.map((sec, i) => (
                    <section
                        key={i}
                        className={`trademark-section ${openSections.includes(i) ? "" : "collapsed"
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
                    className="trademark-footer"
                    dangerouslySetInnerHTML={{ __html: trademarkData.footer.content }}
                />
            </div>
        </div>
    );
}
