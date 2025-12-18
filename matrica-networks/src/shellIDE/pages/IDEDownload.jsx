
import { Download, ChevronRight } from 'lucide-react';
import './IDEDownload.css';
import IDEHeader from '../components/IDEHeader';
import IDEFooter from '../components/IDEFooter';

const IDEDownload = () => {
    const handleMacDownload = (filename) => {
        alert(`Downloading ${filename}...`);
    };

    const handleWindowsDownload = (filename) => {
        alert(`Downloading ${filename}...`);
    };

    const systemRequirements = [
        { label: 'Operating System', value: 'macOS 10.15+ or Windows 10/11' },
        { label: 'Processor', value: 'Intel Core i5/Apple M1 or better' },
        { label: 'Memory', value: '8GB RAM or higher recommended' },
        { label: 'Storage', value: 'At least 2GB available space' },
        { label: 'Graphics', value: 'OpenGL 2.0 compatible' },
        { label: 'Internet Connection', value: 'Required (5 Mbps or faster recommended)' }
    ];

    const macInstallSteps = [
        '1. Double-click the downloaded installer (.dmg)',
        '2. Drag and drop the Shell icon to the Applications folder',
        '3. Launch Shell from the Applications folder',
        '4. If prompted about security settings, go to System Preferences > Security & Privacy to allow the app'
    ];

    const windowsInstallSteps = [
        '1. Run the downloaded installer (.exe)',
        '2. Follow the installation wizard steps',
        '3. Choose installation location and preferences',
        '4. Launch Shell from the Start menu or desktop shortcut'
    ];

    const firstLaunchSteps = [
        '1. Launch Shell',
        '2. Choose language (Chinese/English/Others)',
        '3. Select theme (Light/Dark/System)',
        '4. Import existing editor settings if needed',
        '5. Sign in with your GitHub account (optional)',
        '6. Configure AI assistant preferences'
    ];

    const troubleshootingSteps = [
        '1. Verify system requirements are met',
        '2. Ensure you have the latest version',
        '3. Check antivirus settings',
        '4. Update your system to the latest version',
        '5. Clear temporary files and restart your system',
        '6. Check firewall settings for network access'
    ];

    return (
        <div className="IDE-download-page">
            <IDEHeader />
            <section className="IDE-download-header">
                <div className="IDE-download-header-content">
                    <h1>Shell IDE Download</h1>
                    <p>
                        Shell IDE is an AI-powered coding partner with comprehensive IDE features,
                        real-time AI assistance, and intelligent code generation capabilities
                    </p>
                    <div className="IDE-version-info">
                        <span className="IDE-latest-version">Latest Version: 1.0.10282</span>
                        <span className="IDE-release-date">Released: February 17, 2025</span>
                    </div>
                </div>
            </section>

            <section className="IDE-download-platforms">
                <div className="IDE-platforms-container">
                    <div className="IDE-platform-section IDE-mac-section">
                        <h2>Mac</h2>
                        <p className="IDE-platform-subtitle">macOS 10.15+</p>
                        <div className="IDE-download-buttons">
                            <button
                                className="IDE-download-btn"
                                onClick={() => handleMacDownload('Shell-1.0.10282-arm64.dmg')}
                            >
                                <Download size={20} />
                                Download .dmg (Apple Silicon)
                            </button>
                            <p className="IDE-download-hash">SHA256: cf101005aa05232615d81beacb4b6987a6e8dbf857c8b1fdf116dc33dcb</p>
                        </div>
                        <div className="IDE-download-buttons">
                            <button
                                className="IDE-download-btn"
                                onClick={() => handleMacDownload('Shell-1.0.10282-intel.dmg')}
                            >
                                <Download size={20} />
                                Download .dmg (Intel)
                            </button>
                            <p className="IDE-download-hash">SHA256: a560febe1085b29ffecd1c8fe7631521f0d7d5cd7f84507c0d588aa0cc5f</p>
                        </div>
                    </div>

                    <div className="IDE-platform-section IDE-windows-section">
                        <h2>Windows</h2>
                        <p className="IDE-platform-subtitle">Windows 10 & 11</p>
                        <div className="IDE-download-buttons">
                            <button
                                className="IDE-download-btn"
                                onClick={() => handleWindowsDownload('Shell-1.0.10282-x64.exe')}
                            >
                                <Download size={20} />
                                Download .exe (64-bit)
                            </button>
                            <p className="IDE-download-hash">SHA256: f3f04ec37096ed5c0cab3eb05eef6d5f259e5260cd8c37d29d708b54a3</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="IDE-system-requirements">
                <div className="IDE-requirements-container">
                    <div className="IDE-requirements-grid">
                        <h2>System Requirements</h2>
                        {systemRequirements.map((req, index) => (
                            <div key={index} className="IDE-requirement-item">
                                <span className="IDE-requirement-label">{req.label}:</span>
                                <span className="IDE-requirement-value">{req.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="IDE-installation-guides">
                <div className="IDE-guides-container">
                    <div className="IDE-guide-section">
                        <h2>Mac Installation</h2>
                        <ol className="IDE-installation-steps">
                            {macInstallSteps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>

                    <div className="IDE-guide-section">
                        <h2>Windows Installation</h2>
                        <ol className="IDE-installation-steps">
                            {windowsInstallSteps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            <section className="IDE-first-launch">
                <div className="IDE-first-launch-container">
                    <h2>First Launch Setup</h2>
                    <ol className="IDE-setup-steps">
                        {firstLaunchSteps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="IDE-troubleshooting">
                <div className="IDE-troubleshooting-container">
                    <h2>Troubleshooting</h2>
                    <p className="IDE-troubleshooting-intro">
                        If you encounter issues during installation or startup:
                    </p>
                    <ol className="IDE-troubleshooting-steps">
                        {troubleshootingSteps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                    <div className="IDE-troubleshooting-footer">
                        <p>For detailed solutions, visit the official download page
                            <a href="#" className="IDE-help-link"> click here</a>
                        </p>
                    </div>
                </div>
            </section>

            <IDEFooter />
        </div>
    );
}

export default IDEDownload;
