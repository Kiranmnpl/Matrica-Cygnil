import { Download, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import './PsychyHomePage.css';
import { useEffect, useRef } from 'react';

import sqlmap from '../assets/tool-logo-sqlmap.svg';
import burp from '../assets/tool-logo-burp.svg';
import ffuf from '../assets/tool-logo-ffuf.svg';
import hydra from '../assets/tool-logo-hydra.svg';
import john from '../assets/tool-logo-john.svg';
import maltego from '../assets/tool-logo-maltego.svg';
import metasploit from '../assets/tool-logo-metasploit.svg';
import netexec from '../assets/tool-logo-netexec.svg';
import nmap from '../assets/tool-logo-nmap.svg';
import responder from '../assets/tool-logo-responder.svg';
import starkiller from '../assets/tool-logo-starkiller.svg';
import wireshark from '../assets/tool-logo-wireshark.svg';
import aircrack from '../assets/tool-logo-aircrack.svg';
import empire from '../assets/tool-logo-empire.svg';

import psychybootvideo from '../assets/psychy-boot-video.mp4';

import xfce from '../assets/logo-xfce.svg';
import kde from '../assets/logo-kde.svg';
import gnome from '../assets/logo-gnome.svg';
import xfceDesktop from "../assets/xfce-desktop-env.png"
import kdeDesktop from "../assets/kde-desktop-env.gif"
import gnomeDesktop from "../assets/gnome-desktop-env.webp"


import arm from '../assets/psychy-arm.svg';
import cloud from '../assets/psychy-cloud.svg';
import containers from '../assets/psychy-container.svg';
import usb from '../assets/psychy-usb.svg';
import vm from '../assets/psychy-vm.svg';
import utm from '../assets/utm.svg';
import wsl from '../assets/Windows.svg';
import baremetal from '../assets/bare-metal-disk.png'
const PsychyHomePage = () => {

    useEffect(() => {
        // 🏷️ Change tab title
        document.title = "Psychy | Matrica Networks";

        // 🖼️ Change tab icon
        const favicon = document.querySelector("link[rel~='icon']");
        if (favicon) {
            favicon.href = "/SS.svg"; // ✅ served from public folder
        } else {
            const newFavicon = document.createElement("link");
            newFavicon.rel = "icon";
            newFavicon.href = "/SS.svg";
            document.head.appendChild(newFavicon);
        }
    }, []);


    const tools = [
        { name: "SQLMap", img: sqlmap },
        { name: "Wireshark", img: wireshark },
        { name: "NetExec", img: netexec },
        { name: "FFUF", img: ffuf },
        { name: "Empire", img: empire },
        { name: "Starkiller", img: starkiller },
        { name: "Aircrack-ng", img: aircrack },
        { name: "Burp Suite", img: burp },
        { name: "Hydra", img: hydra },
        { name: "John the Ripper", img: john },
        { name: "Maltego", img: maltego },
        { name: "Metasploit", img: metasploit },
        { name: "Nmap", img: nmap },
        { name: "Responder", img: responder },
    ];
    const desktopEnvironments = [
        {
            name: "Xfce (Lightweight)",
            img: xfce,
            desktopImg: xfceDesktop,
            description: `Xfce offers a fast, low-resource desktop that feels responsive on both modern and older hardware. 
Its modular design lets you install only what you need for focused, reliable daily work.`,
            highlights: [
                "Very low CPU/RAM footprint with fast startup and snappy UX",
                "Modular components you can mix and match to suit your workflow",
                "Clean, traditional layout that stays out of the way",
                "Ideal for live USBs, VMs, and long battery life",
            ],
            bestFor: [
                "Developers (coding, databases), cloud and DevOps engineers, sysadmins",
                "Cybersecurity: offensive/defensive labs, DFIR triage, network capture",
                "Digital/computer forensics, reverse engineering, security research",
                "Activists, journalists, safer-use profiles where stealth and efficiency matter",
            ],
        },
        {
            name: "GNOME (Focused & Simple)",
            img: gnome,
            desktopImg: gnomeDesktop,
            description: `GNOME streamlines tasks through the Activities Overview, bringing windows, apps, and notifications 
into a single, intuitive place. It emphasizes clarity, keyboard-driven workflows, and minimal distractions.`,
            highlights: [
                "Activities Overview for quick window/app switching and search",
                "Opinionated, consistent UX with accessibility-first design",
                "Keyboard-centric productivity and clean multitasking",
                "Great defaults for newcomers and focused professionals",
            ],
            bestFor: [
                "Developers who value minimalism and flow, product teams, researchers",
                "Blue-team operations, incident response dashboards, documentation",
                "Journalists and sources needing a predictable, distraction-free UI",
                "Domestic-violence services and safer-use setups with simple onboarding",
            ],
        },
        {
            name: "KDE Plasma (Customizable & Powerful)",
            img: kde,
            desktopImg: kdeDesktop,
            description: `KDE Plasma is highly configurable while remaining light and responsive. 
Tailor panels, widgets, themes, and shortcuts to build a workstation that fits how you work—without sacrificing performance.`,
            highlights: [
                "Deep customization: panels, widgets, tiling, themes, shortcuts",
                "Powerful features with a light footprint and modern effects",
                "Flexible layouts for multi-monitor and specialized labs",
                "Fine-grained controls ideal for power users",
            ],
            bestFor: [
                "Reverse engineering, firmware analysis, complex multi-window setups",
                "Red/blue teaming with custom dashboards and telemetry panes",
                "Full-stack DevOps, observability, NetOps, protocol analysis",
                "Investigative environments needing tailored evidence workspaces",
            ],
        },
    ];

    const trackRef = useRef(null);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        // Duplicate tools to simulate infinite loop
        let currentIndex = 0;
        const visibleCount = 6;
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

        const interval = setInterval(slideTools, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="psychy-home">
            <Navigation />
            <section className="psychy-hero">
                <div className="psychy-hero-container">
                    <div className="psychy-hero-image">
                        <video
                            src={psychybootvideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className='psychy-hero-video'
                        />
                    </div>

                    <div className="psychy-hero-content">
                        <h1 className="psychy-hero-title">
                            Psychy Linux: Secure OS for Builders and Defenders
                        </h1>
                        <p className="psychy-hero-description">
                            Psychy Linux is a privacy-focused, censorship-resistant operating system for
                            developers, cybersecurity teams, cloud and DevOps engineers, DFIR, reverse
                            engineering, and investigative work—fast, secure, and production-ready.​                        </p>
                        <div className="psychy-hero-buttons">
                            <Link to="/get-psychy" className="psychy-btn psychy-btn-primary">
                                <Download size={18} />
                                DOWNLOAD
                            </Link>
                            <Link to="/documentation" className="psychy-btn psychy-btn-secondary">
                                <BookOpen size={18} />
                                DOCUMENTATION
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="psychy-main-section">
                <h1 className="psychy-main-title">The Industry Standard</h1>
                <p className="psychy-main-subtitle">
                    Psychy Linux is not about its tools, nor the operating system. Psychy Linux is a platform.
                </p>

                <div className="psychy-features">
                    <div className="psychy-feature">
                        <h3>⚙️ Make Your Job Easier</h3>
                        <p>You can take any Linux and install pentesting tools on it, but you have to set the tools up manually and configure them. Psychy is optimized to reduce the amount of work, so a professional can just sit down and go.</p>
                    </div>
                    <div className="psychy-feature">
                        <h3>🌍 Psychy Everywhere</h3>
                        <p>A version of Psychy is always close to you, no matter where you need it. Mobile devices, Containers, ARM, Cloud providers, Windows Subsystem for Linux, Pre-built Virtual Machine, Installer Images, and others are all available.</p>
                    </div>
                    <div className="psychy-feature">
                        <h3>🧩 Customization</h3>
                        <p>With the use of metapackages, optimized for the specific tasks of a security professional, and a highly accessible and well documented ISO customization process, it's always easy to generate an optimized version of Psychy for your specific needs.</p>
                    </div>
                    <div className="psychy-feature">
                        <h3>📖 Documentation</h3>
                        <p>Whether you are a seasoned veteran or a novice, our documentation will have all the information you will need to know about Psychy Linux. Multiple tips and "recipes" are available, to help ease doubts or address any issues. All documentation is open, so you can easily contribute.</p>
                    </div>
                    <div className="psychy-feature">
                        <h3>💬 Community</h3>
                        <p>Psychy Linux, with its BackTrack lineage, has a vibrant and active community. There are active Psychy forums, IRC Channel, Psychy Tools listings, an open bug tracker system, and even community provided tool suggestions.</p>
                    </div>
                </div>
            </section>

            <section className="psychy-screenshot-section">
                <div className="psychy-screenshot-placeholder">
                    🖥️ Desktop Screenshot
                </div>
            </section>

            <section className="psychy-tools-carousel">
                <h2>All the tools you need</h2>
                <p>
                    The Psychy Linux penetration testing platform contains a vast array of tools and utilities.
                    <br />
                    From information gathering to final reporting, Psychy enables security and IT professionals.
                </p>
                <p><strong>Find out all about  <Link to="/documentation/tools-doc"> Psychy's Tools ›</Link></strong></p>

                <div className="psychy-carousel-wrapper">
                    <div className="psychy-carousel-track" ref={trackRef}>
                        {[...tools, ...tools.slice(0, 6)].map((tool, index) => (
                            <div key={index} className="psychy-tool-card">
                                <img className="psychy-tool-card-img" src={tool.img} alt={tool.name} />
                                <span className='psychy-tool-card-name' >{tool.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </section>

            <section className="psychy-platforms-section">
                <div className="psychy-platform-grid">
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={arm} />
                            </div>
                            <h3>ARM</h3>
                        </div>
                        <p>Psychy Linux on ARM (ARM64/aarch64) delivers efficient, stable performance for
                            modern SBCs and servers, offering broad device compatibility.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={cloud} />
                            </div>
                            <h3>Cloud</h3>
                        </div>
                        <p>Psychy Linux cloud images support cloud-init and virtio defaults for KVM/OpenStack,
                            running seamlessly on AMD EPYC and Intel Xeon instances across major clouds.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={containers} />
                            </div>
                            <h3>Containers</h3>
                        </div>
                        <p>Psychy Linux for containers runs Docker and OCI workloads securely with cgroups
                            v2, namespaces, and seccomp on AMD/Intel x86_64 and ARM64 platforms.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={usb} />
                            </div>
                            <h3>USB</h3>
                        </div>
                        <p>Psychy Linux USB live boot provides persistent, fast testing and installation with wide
                            hardware coverage on AMD/Intel x86_64 and ARM64 across UEFI and Legacy
                            BIOS.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={vm} />
                            </div>
                            <h3>Virtual Machines</h3>
                        </div>
                        <p>Psychy Linux in virtual machines runs efficiently on VMware, VirtualBox, and
                            QEMU/KVM with virtio drivers and SPICE-ready graphics on AMD and Intel hosts.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon-wsl">
                                <img src={wsl} />
                            </div>
                            <h3>WSL</h3>
                        </div>
                        <p>Psychy Linux on WSL supports systemd-enabled workflows and WSL GUI apps on
                            Windows PCs powered by AMD Ryzen and Intel processors.</p>
                    </div>
                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon">
                                <img src={baremetal} />
                            </div>
                            <h3>Bare-metal</h3>
                        </div>
                        <p><strong>Single-boot</strong></p>
                        <p>Psychy Linux bare metal single-boot installs cleanly on x86_64 (AMD Ryzen/EPYC
                            and Intel) and ARM64 with UEFI and Legacy BIOS support for maximum reliability
                            and speed.</p> <br />
                        <p><strong>Multi-boot</strong></p>
                        <p>Psychy Linux bare-metal multi-boot enables GRUB2-based dual‑boot and multi‑boot
                            alongside Windows and other Linux distributions on AMD/Intel x86_64 and ARM64
                            systems.</p>
                    </div>

                    <div className="psychy-platform">
                        <div className="psychy-platform-header">
                            <div className="psychy-platform-icon-utm">
                                <img src={utm} />
                            </div>
                            <h3>UTM</h3>
                        </div>
                        <p>Psychy Linux on UTM runs reliably on macOS for Intel and Apple Silicon (M‑series),
                            delivering a fast, secure developer environment.</p>
                    </div>
                </div>
            </section>

            <section className="psychy-desktop-section">
                <h2 className="psychy-desktop-header">Choose the Desktop<br />you prefer</h2>
                <div className="psychy-desktop-maincard">
                    {desktopEnvironments.map((desktop, index) => (
                        <div
                            key={index}
                            className={`psychy-desktop-card ${index % 2 === 1 ? "reverse" : ""}`}
                        >
                            <div className="psychy-desktop-text">
                                <div className="psychy-desktop-title">
                                    <div className="psychy-desktop-logo">
                                        <img src={desktop.img} />
                                    </div>
                                    <h3>{desktop.name}</h3>
                                </div>
                                <p>{desktop.description}</p>

                                <h4>Highlights:</h4>
                                <ul>
                                    {desktop.highlights.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>

                                <h4>Best for:</h4>
                                <ul>
                                    {desktop.bestFor.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="psychy-desktop-img">
                                <img
                                    src={desktop.desktopImg}
                                    alt={`${desktop.name} desktop`}
                                    className="psychy-desktop-env-img"
                                />

                            </div>
                        </div>
                    ))}
                </div>

            </section>

            <footer className="psychy-footer">
                <div className="psychy-footer-grid">
                    <div>
                        <h4>Links</h4>
                        <ul>
                            <li><Link to="/psychy">Home</Link></li>
                            <li><Link to="/get-psychy">Download / Get Psychy</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/documentation/doc-pages">OS Documentation</Link></li>
                            <li><Link to="/documentation/tools-doc">Tool Documentation</Link></li>
                            <li><a href="#">Archived Releases</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Platforms</h4>
                        <ul>
                            <li><a href="get-psychy">ARM (SBC)</a></li>
                            <li><a href="get-psychy">Amazon AWS</a></li>
                            <li><a href="get-psychy">Docker</a></li>
                            <li><a href="get-psychy">Linode</a></li>
                            <li><a href="get-psychy">Microsoft Azure</a></li>
                            <li><a href="get-psychy">Microsoft Store (WSL)</a></li>
                            <li><a href="get-psychy">Vagrant</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Development</h4>
                        <ul>
                            <li><Link to="/developers/bug-tracker">Bug Tracker</Link></li>
                            <li><a href="#">Network Mirror</a></li>
                            <li><a href="#">Package Tracker</a></li>
                            <li><Link to="/developers/git-repo">GitHub</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Follow Us</h4>
                        <ul>
                            <li><a href="#">Facebook</a></li>
                            <li><a href="https://www.instagram.com/psychyos2025/">Instagram</a></li>
                            <li><a href="https://x.com/psychyos2025">X</a></li>
                            <li><a href="#">Newsletter</a></li>
                            <li><a href="#">RSS</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Policies</h4>
                        <ul>
                            <li><a href="#">Cookie Policy</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Trademark Policy</a></li>
                        </ul>
                    </div>
                </div>
                <p className="psychy-copyright">© Copyrights 2025 Matrica Networks Pvt Ltd All rights reserved</p>
            </footer>
        </div>
    );
};

export default PsychyHomePage;
