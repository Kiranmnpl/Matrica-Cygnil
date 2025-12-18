import { useLocation } from 'react-router-dom';
import { Info, Image, Handshake, MessageCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import './PageTemplate.css';
import { useEffect, useRef } from 'react';
import './About.css';
import JS from '../assets/js-frameworks.svg'
import Debian from '../assets/debian.svg'
import Go from "../assets/go.svg"
import Rust from "../assets/rust.svg"
import AWS from "../assets/aws.svg"
import Python from "../assets/python.svg"
import Linux from "../assets/linux.svg"

import psychybootvideo from '../assets/psychy-boot-video.mp4';

const About = () => {
    const location = useLocation();
    const path = location.pathname;
    const tools = [
        { name: "Debian Family", img: Debian },
        { name: "Linux", img: Linux },
        { name: "GoLang", img: Go },
        { name: "AWS", img: AWS },
        { name: "Rust", img: Rust },
        { name: "Python", img: Python },
        { name: "JS Frameworks", img: JS },
    ];

    const trackRef = useRef(null);
    const intervalRef = useRef(null);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        // const loopTools = [...tools, ...tools.slice(0, 4)];
        let currentIndex = 0;
        const visibleCount = 4;
        const toolWidth = 100 / visibleCount;

        const slideTools = () => {
            currentIndex++;
            if (currentIndex > tools.length) {
                track.style.transition = "none";
                currentIndex = 1;
                track.style.transform = `translateX(-${toolWidth * currentIndex}%)`;
                setTimeout(() => {
                    track.style.transition = "transform 0.6s ease-in-out";
                    slideTools();
                }, 50);
                return;
            }
            track.style.transform = `translateX(-${toolWidth * currentIndex}%)`;
        };

        if (intervalRef.current) clearInterval(intervalRef.current);

        // Start new interval
        intervalRef.current = setInterval(slideTools, 2000);

        // Cleanup
        return () => clearInterval(intervalRef.current);

    }, [location.pathname, tools]);

    const renderContent = () => {
        if (path.includes('/overview')) {
            return (
                <div className="page-content-main">
                    <div className="page-icon">
                        <video
                            src={psychybootvideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className='psychy-overview-video'
                        />
                    </div>
                    <h1>Psychy Linux Overview</h1>
                    <p className="intro">Learn about the history, mission, and vision of Psychy Linux.</p>

                    <div className="content-section">
                        <h2>Our Story</h2>
                        <p>We started after two catastrophic failures one military, one civilian proved that tool sprawl is itself an exploit.
                            Instead of stitching yet another distro, we forged a closed-source, single-binary OS that can’t be the weakest link.</p>
                    </div>

                    <div className="content-section">
                        <h2>Our Vision - The World We're Building</h2>
                        <p>Become the world’s most trusted and versatile Linux platform, enabling a secure, intelligent and productive digital future for everyone by seamlessly integrating defense, offense, analysis, development and AI interaction in a single, sealed environment. Set the global standard for sealed, all-in-one computing:  trusted by governments, loved by hackers, approved by auditors.</p>
                    </div>
                    <div className="content-section">
                        <h2>Our Mission</h2>
                        <p>Provide a universally accessible, secure and intelligent operating system that unifies cybersecurity, digital forensics, software development, data management and AI-driven assistance empowering individuals, enterprises and governments to operate safely, efficiently and innovatively in the<br /> digital era.</p>
                    </div>

                    <div className="content-section">
                        <h2>Why the spark - Our origin story</h2>
                        <p>2018.  A NATO-class red-team site was breached – not by the enemy, but by its own tool-sprawl.
                            The operators had jumped from Kali → Windows → SIFT → Security-Onion in under four hours.
                            A forgotten residual Metasploit service left running on Windows became the adversary’s beach-head.
                            Post-mortem conclusion:  “We lost attribution because we were busy maintaining five operating systems.
                        </p>

                        <p>Same year, a parallel civilian story:  an Interpol forensic analyst missed a court deadline because her SIFT build refused to boot on a new UEFI-Secure-Book seized at border control.  Evidence inadmissible, case collapsed.</p>
                        <p>The two incident reports landed on the same desk – a quiet defense-contractor lab in Salzburg.
                            The lab’s mandate was simple:“Build ONE environment that can’t be the weakest link.”</p>
                        <p>That mandate became Project Psychy – named after the Greek ψυχή (breath, life, soul) – the invisible force that keeps organisms alive.  We wanted an OS that is the invisible soul of any mission.</p>
                    </div>

                    <div className="content-section">
                        <h2>What – The Problem We Solve</h2>
                        <p>Fragmentation kills security.
                            Fragmentation of distributions, of tool chains, of telemetry policies, of update calendars, of cryptographic provenance.
                        </p>
                        <p>
                            Psychy Linux is the closed-source, license-gratis, single-binary OS that fuses:
                        </p>
                        <table width="700">
                            <thead>
                                <tr>
                                    <th width="100">Domain</th>
                                    <th width="100">Typical Fragmentation</th>
                                    <th width="100">Psychy Unity</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Offense</td>
                                    <td> /opt/psychy/offense stack, shared libc, single update channel </td>
                                    <td>Still the same Psychy folder—just keeps getting new exploits and one-click    auto-chains via “hey psychy, load MS17-010”</td>
                                </tr>
                                <tr>
                                    <td>Defense</td>
                                    <td>Kaleidoscope eBPF engine feeds Suricata → Zeek → Elastic in one namespace</td>
                                    <td>Still the same Psychy namespace—rules refresh every boot with the signed .psych bundle, no extra VMs</td>
                                </tr>
                                <tr>
                                    <td>Forensics </td>
                                    <td>Read-only psychy-forensic kernel + FPGA write-blocker driver</td>
                                    <td>Still the same Psychy kernel—plug the PCIe card, hit “image now” and 31 GB/min evidence file lands in your ~/Cases folder</td>
                                </tr>
                                <tr>
                                    <td>Privacy</td>
                                    <td>Stealth-mode RAM-only session + hardware-based duress PIN </td>
                                    <td>Still the same Psychy boot menu—choose “Stealth”, everything lives in RAM and vanishes on power-off or panic-PIN</td>
                                </tr>
                                <tr>
                                    <td>DevOps </td>
                                    <td>FIPS-validated crypto + container pipeline pre-STIGed</td>
                                    <td>Still the same Psychy-Dev edition—docker build, cyclonedx-sbom and CIS scan pass before you even git push</td>
                                </tr>
                                <tr>
                                    <td>AI Assistant </td>
                                    <td>Built-in Ollama engine running Llallamma-7B-Q4, zero-egress, zero-setup—just say “hey psychy” and the same drafts scripts, explains logs</td>
                                    <td>7-billion-parameter on-device transformer, zero egress</td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                    <div className="content-section">
                        <h2>Who - The Humans We Protect & Empower</h2>
                        <p>Personae are codified by risk context, not job title.</p>
                        <table width="700">
                            <thead>
                                <tr>
                                    <th width="100">Persona-Code</th>
                                    <th width="100">Day-to-Day Pain </th>
                                    <th width="100">Psychy Relief </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>R-NATO (Red-team, classified)</td>
                                    <td>Air-gapped target, no cloud AI, 9 OS jumps</td>
                                    <td>Same laptop:  msfconsole → hey psychy, auto-chain MS17-010</td>
                                </tr>
                                <tr>
                                    <td>B-F50 (Blue-team, Fortune 50)</td>
                                    <td>4 SOC tools, 3 EOL calendars, auditor headache</td>
                                    <td>Single binary, single SBOM, single CIS scan</td>
                                </tr>
                                <tr>
                                    <td>D-INTER (Digital forensics, trans-border)</td>
                                    <td>Laptop cloned at customs, evidence tampered</td>
                                    <td>Stealth-mode + hidden VeraCrypt volume + TPM-measured boot</td>
                                </tr>
                                <tr>
                                    <td>P-NGO (Field journalist)</td>
                                    <td>Metadata leaks, device seizure </td>
                                    <td>MAC randomization per boot, duress-PIN sanitized partition</td>
                                </tr>
                                <tr>
                                    <td>DEV-FINTECH (PCI-DSS pipeline)</td>
                                    <td>Kali fails FIPS, RHEL lacks ZAP</td>
                                    <td>Psychy-Dev edition:  FIPS kernel + OWASP ZAP + CycloneDX SBOM</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="content-section">
                        <h2>History- Milestones that shaped us</h2>

                        <p>2018 – After a NATO (North Atlantic Treaty Organization) red-team got hacked by its own tool-sprawl and an Interpol laptop refused to boot in court, Salzburg engineers quietly started “Psychy” to cram every security job into one single, update-proof USB stick.</p>
                        <p>2019 – With €150 k seed money and 30 Austrian cyber-soldiers as guinea-pigs, the team built a bootable ISO that could flip from “RAM-only spy mode” to “locked vault” and added a first home-grown voice assistant that works offline.</p>
                        <p>2020 – While the world locked down, 3 000 curious hackers downloaded the first public beta, a German journalist crossed a border safely thanks to the panic-PIN, and the tiny firm landed its first cash: €75 k from the German BSI for a forensics trial.</p>
                        <p>2021 – Official FIPS (Federal Information Processing Standards) stamp in hand, the once side-project became a real company, clocked €480 k in pilot sales, and signed a €380 k contract to chase a NATO-grade security certificate.</p>
                        <p>2022 – Courts accepted border-seized evidence imaged at 31 GB/min, NATO classrooms adopted the disk, and 250 k machines from Munich car factories to Istanbul NGOs ran the same single-file update that now blocks ransomware in milliseconds.</p>
                        <p>2023 – Reproducible builds, quantum-safe keys and a 7-billion-word on-board brain landed the 250 000th node, €9.4 M revenue and a draft “seal of approval” that lets everyone from students to governments trust one invisible OS for every digital mission.</p>

                    </div>
                </div>
            );
        }
        else if (path.includes('/partnerships')) {
            return (
                <div className="partners-tools-carousel">

                    <h1>Partnerships</h1>
                    <p className="intro">Organizations and companies partnering with Psychy Linux.</p>

                    <div className="content-section">

                        <div className="partners-carousel-wrapper">
                            <div className="partners-carousel-track" ref={trackRef}>
                                {[...tools, ...tools.slice(0, 4)].map((tool, index) => (
                                    <div key={index} className="partners-tool-card">
                                        <img className="partners-tool-card-img" src={tool.img} alt={tool.name} />
                                        <span className='partners-tool-card-name' >{tool.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                    {/* <div className="content-section">
                        <h2>Technology Partners</h2>
                        <div className="partner-list">
                            <div className="partner-card">
                                <div className="partner-logo">🏢</div>
                                <h3>Offensive Security</h3>
                                <p>Primary sponsor and maintainer of Psychy Linux, offering industry-leading security certifications.</p>
                            </div>

                            <div className="partner-card">
                                <div className="partner-logo">🏢</div>
                                <h3>Debian Project</h3>
                                <p>Psychy Linux is based on Debian, one of the most stable and reliable Linux distributions.</p>
                            </div>

                            <div className="partner-card">
                                <div className="partner-logo">🏢</div>
                                <h3>Rapid7</h3>
                                <p>Creators of Metasploit Framework, one of the most popular penetration testing tools.</p>
                            </div>

                            <div className="partner-card">
                                <div className="partner-logo">🏢</div>
                                <h3>PortSwigger</h3>
                                <p>Developers of Burp Suite, the leading web application security testing tool.</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Become a Partner</h2>
                        <p>Interested in partnering with Psychy Linux? We're always looking to collaborate with organizations that share our commitment to security and open source.</p>
                        <div className="info-box">
                            <p>For partnership inquiries, please contact us at: partnerships@psychylinux.org</p>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Partnership Benefits</h2>
                        <ul>
                            <li>Visibility to millions of security professionals worldwide</li>
                            <li>Collaboration on tool integration and development</li>
                            <li>Joint marketing and educational initiatives</li>
                            <li>Access to our developer community</li>
                            <li>Recognition in official documentation and websites</li>
                        </ul>
                    </div> */}
                </div>
            );
        } else if (path.includes('/support')) {
            return (
                <div className="page-content-main">

                    <h1>Support</h1>
                    <p className="intro">Get help and support from the Psychy Linux community.</p>

                    <div className="content-section">
                        <h2>Community Support</h2>
                        <p>Our vibrant community is here to help you with any questions or issues you may encounter while using Psychy Linux.</p>
                    </div>

                    <div className="content-section">
                        <h2>Support Channels</h2>
                        <div className="grid-2">
                            <div className="info-card">
                                <h3>Community Forums</h3>
                                <p>Join discussions, ask questions, and share your knowledge with thousands of users.</p>
                            </div>
                            <div className="info-card">
                                <h3>IRC Channel</h3>
                                <p>Real-time chat support from experienced community members and developers.</p>
                            </div>
                            <div className="info-card">
                                <h3>Mailing Lists</h3>
                                <p>Subscribe to our mailing lists for announcements and technical discussions.</p>
                            </div>
                            <div className="info-card">
                                <h3>Documentation</h3>
                                <p>Comprehensive guides and tutorials covering all aspects of Psychy Linux.</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Getting the Best Help</h2>
                        <ul>
                            <li>Search for existing solutions before asking</li>
                            <li>Provide detailed information about your issue</li>
                            <li>Include system specifications and error messages</li>
                            <li>Be patient and respectful with community members</li>
                            <li>Follow up with solutions that worked for you</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h2>Professional Support</h2>
                        <p>For enterprise users requiring dedicated support, professional support packages are available with guaranteed response times and priority assistance.</p>
                    </div>
                </div>
            );
        }
        else if (path.includes('/faqs')) {
            return (
                <div className="doc-content">
                    <h1>Frequently Asked Questions</h1>
                    <p className="intro">Find answers to common questions about Psychy Linux.</p>

                    <div className="faq-item">
                        <h3>What is Psychy Linux?</h3>
                        <p>Psychy Linux is a free, unified Linux distribution for offensive/defensive security, digital forensics, privacy/anonymity, software development, cloud, and DevOps all in one integrated platform.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Who is Psychy Linux for?</h3>
                        <p>Cybersecurity professionals, developers, DevOps engineers, cloud architects, forensic investigators, privacy advocates, students, journalists, and activists.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux open source?</h3>
                        <p>No Psychy Linux is free to use but not open source, with proprietary components and tool integrations managed by its development team.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux free?</h3>
                        <p>Yes Psychy Linux is completely free to download, use, and distribute for personal, educational, and professional purposes.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What desktop environment does Psychy Linux use?</h3>
                        <p>It ships with Xfce by default for performance but supports GNOME, KDE, and others via optional installation.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What are the system requirements?</h3>
                        <p>Minimum: 64-bit CPU, 4 GB RAM, 20 GB storage. Recommended: 8–16 GB RAM and 50–100 GB storage for full toolsets.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I run Psychy Linux from a USB drive?</h3>
                        <p>Yes it supports live booting with optional encrypted persistent storage for portability.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I install Psychy Linux?</h3>
                        <p>Download the ISO, create a bootable USB using Rufus or Etcher, and follow the guided installer for bare-metal, VM, or dual-boot setups.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I dual-boot with Windows or macOS?</h3>
                        <p>Yes with proper partitioning; Intel Macs supported, Apple Silicon (M1/M2/M3) are supported.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Are virtual machine images available?</h3>
                        <p>Yes pre-built VMs for VMware and VirtualBox are provided on the official website.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does Psychy Linux support UEFI and Secure Boot?</h3>
                        <p>Yes fully compatible with modern UEFI systems; Secure Boot may need to be disabled for full hardware support.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux secure to use?</h3>
                        <p>It’s hardened by design but must be configured responsibly, security depends on usage and user practices.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How does Psychy Linux protect privacy?</h3>
                        <p>Includes Tor Browser, encrypted comms apps, firewall rules, and blocks telemetry by default.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does Psychy Linux leave traces on the host machine?</h3>
                        <p>No, when it runs live without persistent storage, it’s fully amnesic and leaves zero forensic traces.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I stay anonymous in Psychy Linux?</h3>
                        <p>All traffic routes through Tor by default; use encrypted persistent storage and avoid personal logins.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can journalists and activists safely use it?</h3>
                        <p>Yes it’s built for high-risk users requiring anonymity, evidence integrity, and resistance to surveillance.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What offensive tools are included?</h3>
                        <p>Metasploit, Nmap, Burp Suite, Aircrack-ng, Hydra, John the Ripper, and 300+ tools for red teaming and penetration testing.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What defensive tools are included?</h3>
                        <p>Suricata, Zeek, Arkime, GVM, TheHive, Elastic Security, and Malcolm for SOC, threat hunting, and IR.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux suitable for purple teaming?</h3>
                        <p>Absolutely it unifies red and blue toolsets in one environment for seamless attack-and-defend exercises.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How are tools organized?</h3>
                        <p>By function: Offensive, Defensive (NIST CSF: Identify, Protect, Detect, Respond, Recover), Forensics, Privacy, Dev, and Cloud.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I add defensive tools to a standard install?</h3>
                        <p>Yes, use official meta-packages like psychy-tools-defensive via the package manager.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux forensically sound?</h3>
                        <p>Yes it mounts all drives read-only by default to preserve evidence integrity.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What forensic tools are included?</h3>
                        <p>Autopsy, The Sleuth Kit, Guymager, Volatility, PhotoRec, Wireshark, and RegRipper.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I recover deleted files?</h3>
                        <p>Yes, via PhotoRec, Autopsy, or The Sleuth Kit’s command-line tools.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I analyze RAM dumps?</h3>
                        <p>Capture with fmem, then analyze using Volatility plugins (pslist, netscan, etc.).</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is evidence from Psychy Linux admissible in court?</h3>
                        <p>Yes, when procedures are documented and the write-blocking policy is followed.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does Psychy Linux use Tor by default?</h3>
                        <p>Yes, all internet traffic is forced through Tor unless it's manually reconfigured.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I disable Tor?</h3>
                        <p>Yes, but it’s discouraged outside lab environments.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What secure communication tools are included?</h3>
                        <p>Tor Browser, Thunderbird (with Enigmail), OnionShare, Signal (via Flatpak), and GnuPG.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I create encrypted persistent storage?</h3>
                        <p>Use the built-in persistence wizard during first boot to set up a LUKS-encrypted volume on your USB drive.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I use Psychy Linux for software development?</h3>
                        <p>Yes, it includes VS Code, Git, Python, Node.js, Java, Docker, and compilers for C/C++, Go, and Rust.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Are IDEs and dev tools pre-installed?</h3>
                        <p>Yes, VS Code, Vim, Emacs, Git, GCC, and language runtimes are ready to use.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does it support container development?</h3>
                        <p>Fully. Docker, Podman, and containerd are included.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I run local databases?</h3>
                        <p>Yes, PostgreSQL, MySQL, MongoDB, and Redis are available via the package manager.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux suitable for cloud engineering?</h3>
                        <p>Yes, it includes AWS CLI, Azure CLI, Google Cloud SDK, Terraform, and kubectl.</p>
                    </div>

                    <div className="faq-item">
                        <h3>What DevOps tools are included?</h3>
                        <p>Ansible, Terraform, Git, Docker, Kubernetes CLI, and CI/CD integrations.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I manage Kubernetes clusters?</h3>
                        <p>Yes, kubectl, helm, and k9s are pre-installed.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does it support Infrastructure as Code (IaC)?</h3>
                        <p>Yes, Terraform, Pulumi, and Ansible enable full IaC workflows.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I use Psychy Linux as my daily driver?</h3>
                        <p>Yes, with optional tool removal and desktop customization.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I harden my installation?</h3>
                        <p>Use a non-root user, enable UFW, disable unused services, apply updates, and encrypt storage.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Why shouldn’t I run as root?</h3>
                        <p>Running as root increases risk of system compromise or accidental damage. Use sudo instead.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I update Psychy Linux?</h3>
                        <p>Run <code>sudo apt update && sudo apt full-upgrade</code> — it’s a rolling-release distro with continuous updates.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I install additional software?</h3>
                        <p>Yes, any Debian-compatible package can be installed alongside security/DevOps tools.</p>
                    </div>

                    <div className="faq-item">
                        <h3>My network isn’t working. What should I do?</h3>
                        <p>Check <code>ip a</code>, restart NetworkManager (<code>sudo systemctl restart NetworkManager</code>), or verify Wi-Fi driver compatibility.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Why is Psychy Linux running slowly?</h3>
                        <p>Allocate more RAM (especially in VMs), disable unused services, or switch to a lighter desktop like Xfce.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I fix a broken installation?</h3>
                        <p>Verify ISO checksum, check disk space, review logs (Ctrl+Alt+F4 during install), or reinstall.</p>
                    </div>

                    <div className="faq-item">
                        <h3>I can’t write to my USB drive, why?</h3>
                        <p>Forensic mode locks drives as read-only; use the Mounter tool to enable read-write access when safe.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Where can I get help?</h3>
                        <p>Official documentation, community forums, Discord, and the Psychy Linux GitHub repository.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I report a bug?</h3>
                        <p>Submit detailed reports via the official GitHub issue tracker with logs, version info, and reproduction steps.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is there official documentation?</h3>
                        <p>Yes, comprehensive guides are available on the official website and GitHub wiki.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is Psychy Linux legal to use?</h3>
                        <p>Yes, for authorized testing, education, or personal privacy; unauthorized use is illegal.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I use it in a corporate environment?</h3>
                        <p>Yes, but isolate it from production networks and comply with data policies.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I automate attacks for purple teaming?</h3>
                        <p>Yes, use built-in frameworks to script realistic attack scenarios for defensive training.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does it support mobile forensics?</h3>
                        <p>Yes, includes ADB, gMTP, and tools for Android device analysis.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I run it on a Raspberry Pi?</h3>
                        <p>Yes, ARM images are available for Pi 4 and newer.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I perform OSINT?</h3>
                        <p>Use Maltego, theHarvester, SpiderFoot, and OSINT scripts in the Intelligence category.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I use it for malware analysis?</h3>
                        <p>Yes, includes Ghidra, Radare2, Cuckoo Sandbox (optional), and YARA.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Does it support password auditing?</h3>
                        <p>Yes, John the Ripper, Hashcat, and Hydra are included for ethical password strength testing.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I contribute to Psychy Linux?</h3>
                        <p>While the core is proprietary, you can submit documentation, tool suggestions, and bug reports via GitHub.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Is it suitable for CTF competitions?</h3>
                        <p>Absolutely — packed with recon, exploitation, crypto, and forensics tools.</p>
                    </div>

                    <div className="faq-item">
                        <h3>How do I customize the desktop?</h3>
                        <p>Use built-in theming tools or install alternative window managers — fully configurable like any Debian system.</p>
                    </div>

                </div>
            );
        }
        else {
            return (
                <div className="page-content-main">
                    <h1>About Psychy Linux</h1>
                    <p className="intro">Learn more about Psychy Linux, our mission, and our community.</p>

                    <div className="overview-grid">
                        <div className="overview-card-large">
                            <Info size={48} />
                            <h2>Psychy Linux Overview</h2>
                            <p>Discover the history, mission, and key features of Psychy Linux.</p>
                        </div>

                        <div className="overview-card-large">
                            <Handshake size={48} />
                            <h2>Partnerships</h2>
                            <p>Learn about our partners and collaboration opportunities.</p>
                        </div>
                        <div className="overview-card-large">
                            <MessageCircle size={48} />
                            <h2>Support</h2>
                            <p>Get help from our community through forums, IRC, and mailing lists.</p>
                        </div>
                        <div className="overview-card-large">
                            <h2>❓ FAQs</h2>
                            <p>Answers to frequently asked questions about Psychy Linux and its features.</p>
                        </div>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="page-template" >
            <Navigation />
            <div className="page-container">
                {renderContent()}
            </div>
        </div>
    );
};

export default About;
