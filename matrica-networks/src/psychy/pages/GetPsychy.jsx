import { Download, HardDrive, Cloud, Usb, Monitor } from 'lucide-react';
import Navigation from '../components/Navigation';
import './GetPsychy.css';

import arm from '../assets/psychy-arm.svg';
import cloud from '../assets/psychy-cloud.svg';
import containers from '../assets/psychy-container.svg';
import usb from '../assets/psychy-usb.svg';
import vm from '../assets/psychy-vm.svg';
import utm from '../assets/utm.svg';
import wsl from '../assets/Windows.svg';
import baremetal from '../assets/bare-metal-disk.png'

const GetPsychy = () => {
    const downloads = [
        {
            icon: <img src={arm} alt="ARM" />,
            title: 'ARM',
            description: 'Stable Linux for ARM devices, SBCs, and servers.',
            size: '3.6 GB',
            version: '2024.1'
        },
        {
            icon: <img src={cloud} alt="Cloud" />,
            title: 'Cloud',
            description: 'Cloud-init images for major providers and virtualization platforms.',
            size: '3.2 GB',
            version: '2024.1'
        },
        {
            icon: <img src={containers} alt="Containers" />,
            title: 'Containers',
            description: 'Secure Docker on AMD/Intel and ARM64 platforms.',
            size: '4.1 GB',
            version: '2024.1'
        },
        {
            icon: <img src={usb} alt="USB" />,
            title: 'USB',
            description: 'Live boot, fast install on AMD/Intel and ARM.',
            size: 'Varies',
            version: '2024.1'
        },
        {
            icon: <img src={vm} alt="Virtual Machines" />,
            title: 'Virtual Machines',
            description: 'Runs efficiently in VMware, VirtualBox, QEMU/KVM VMs.',
            size: '4.1 GB',
            version: '2024.1'
        },
        {
            icon: <img src={wsl} alt="WSL" height={70} className='utm-wsl' />,
            title: 'WSL',
            description: 'Linux with systemd, GUI on Windows AMD/Intel.',
            size: '4.1 GB',
            version: '2024.1'
        },
        {
            icon: <img src={baremetal} alt="Bare-metal" />,
            title: 'Bare-metal',
            description: 'Installs directly on x86_64 and ARM64 hardware systems.',
            size: '4.1 GB',
            version: '2024.1'
        },
        {
            icon: <img src={utm} alt="UTM" height={70} className='utm-wsl' />,
            title: 'UTM',
            description: 'Runs reliably on macOS Intel and Apple Silicon.',
            size: '4.1 GB',
            version: '2024.1'
        }
    ];

    const platforms = [
        { name: 'ARM', description: 'Raspberry Pi, Pine64, and other ARM devices' },
        { name: 'Android', description: 'Psychy NetHunter for mobile penetration testing' },
        { name: 'WSL', description: 'Windows Subsystem for Linux integration' },
        { name: 'Docker', description: 'Containerized Psychy for quick deployments' }
    ];

    return (
        <div className="get-psychy-page">
            <Navigation />
            <div className="get-psychy-hero">
                <div className="hero-content-download">
                    <Download size={64} />
                    <h1>Download Psychy Linux</h1>
                    <p>Choose the distribution that best fits your needs</p>
                </div>
            </div>

            <div className="download-container">
                <section className="download-section">
                    <h2>Main Distributions</h2>
                    <div className="download-grid">
                        {downloads.map((download, index) => (
                            <div key={index} className="download-card">
                                <div className="download-icon">{download.icon}</div>
                                <h3>{download.title}</h3>
                                <p>{download.description}</p>
                                <div className="download-info">
                                    <span className="size">{download.size}</span>
                                    <span className="version">v{download.version}</span>
                                </div>
                                <button className="download-button">
                                    <Download size={18} />
                                    Download
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="platforms-section-download">
                    <h2>Other Platforms</h2>
                    <div className="platforms-grid">
                        {platforms.map((platform, index) => (
                            <div key={index} className="platform-card-download">
                                <h3>{platform.name}</h3>
                                <p>{platform.description}</p>
                                <button className="platform-button">Get {platform.name}</button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="requirements-section">
                    <h2>System Requirements</h2>
                    <div className="requirements-grid">
                        <div className="requirement-card">
                            <h3>Minimum</h3>
                            <ul>
                                <li>2 GB RAM</li>
                                <li>20 GB disk space</li>
                                <li>64-bit processor</li>
                                <li>Bootable USB or CD/DVD</li>
                            </ul>
                        </div>
                        <div className="requirement-card recommended">
                            <h3>Recommended</h3>
                            <ul>
                                <li>4+ GB RAM</li>
                                <li>50+ GB disk space</li>
                                <li>Modern multi-core processor</li>
                                <li>Dedicated graphics card</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="installation-section">
                    <h2>Installation Guide</h2>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <h3>Download</h3>
                            <p>Choose and download your preferred Psychy Linux image</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">2</div>
                            <h3>Verify</h3>
                            <p>Verify the SHA256 checksum of your download</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">3</div>
                            <h3>Create Media</h3>
                            <p>Write the image to USB or burn to DVD</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">4</div>
                            <h3>Boot & Install</h3>
                            <p>Boot from media and follow installation wizard</p>
                        </div>
                    </div>
                </section>

                <section className="help-section">
                    <h2>Need Help?</h2>
                    <p>Check our comprehensive installation documentation or ask the community for assistance.</p>
                    <div className="help-buttons">
                        <button className="help-btn primary">View Documentation</button>
                        <button className="help-btn secondary">Community Forums</button>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default GetPsychy;
