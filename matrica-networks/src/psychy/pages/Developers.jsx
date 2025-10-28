import { useLocation } from 'react-router-dom';
import { GitBranch, Bug } from 'lucide-react';
import Navigation from '../components/Navigation';
import './PageTemplate.css';

const Developers = () => {
    const location = useLocation();
    const path = location.pathname;

    const renderContent = () => {
        if (path.includes('/git-repo')) {
            return (
                <div className="page-content-main">

                    <h1>Git Repository</h1>
                    <p className="intro">Access and contribute to the Psychy Linux source code.</p>

                    <div className="content-section">
                        <h2>Official Repository</h2>
                        <p>The Psychy Linux project is hosted on GitLab, where you can browse the source code, submit merge requests, and contribute to the project.</p>
                        <div className="info-box">
                            <p><strong>Repository URL:</strong> https://gitlab.com/psychylinux/psychy</p>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Contributing Guidelines</h2>
                        <ul>
                            <li>Fork the repository to your own GitLab account</li>
                            <li>Create a feature branch for your changes</li>
                            <li>Follow the project's coding standards</li>
                            <li>Write clear commit messages</li>
                            <li>Submit a merge request with detailed description</li>
                            <li>Respond to code review feedback</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h2>Development Branches</h2>
                        <div className="grid-2">
                            <div className="info-card">
                                <h3>main</h3>
                                <p>Stable release branch with production-ready code</p>
                            </div>
                            <div className="info-card">
                                <h3>development</h3>
                                <p>Active development branch for upcoming features</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Code of Conduct</h2>
                        <p>All contributors must adhere to our code of conduct. Be respectful, inclusive, and professional in all interactions.</p>
                    </div>
                </div>
            );
        } else if (path.includes('/bug-tracker')) {
            return (
                <div className="page-content-main">
                    <h1>Bug Tracker</h1>
                    <p className="intro">Report issues and track bug fixes for Psychy Linux.</p>

                    <div className="content-section">
                        <h2>Reporting Bugs</h2>
                        <p>Help us improve Psychy Linux by reporting bugs and issues you encounter. Please provide as much detail as possible.</p>
                    </div>

                    <div className="content-section">
                        <h2>Before Submitting a Bug Report</h2>
                        <ul>
                            <li>Search existing issues to avoid duplicates</li>
                            <li>Verify you're using the latest version</li>
                            <li>Check if the issue is already documented</li>
                            <li>Gather relevant system information</li>
                            <li>Create a minimal reproducible example</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h2>Bug Report Template</h2>
                        <div className="code-block">
                            <p><strong>Description:</strong> Clear description of the issue</p>
                            <p><strong>Steps to Reproduce:</strong></p>
                            <p>1. First step<br />2. Second step<br />3. Third step</p>
                            <p><strong>Expected Behavior:</strong> What should happen</p>
                            <p><strong>Actual Behavior:</strong> What actually happens</p>
                            <p><strong>System Information:</strong> Psychy version, kernel version, hardware specs</p>
                            <p><strong>Screenshots:</strong> If applicable</p>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Issue Priorities</h2>
                        <div className="grid-3">
                            <div className="priority-card critical">
                                <h3>Critical</h3>
                                <p>System crashes, data loss, security vulnerabilities</p>
                            </div>
                            <div className="priority-card high">
                                <h3>High</h3>
                                <p>Major functionality broken, significant performance issues</p>
                            </div>
                            <div className="priority-card medium">
                                <h3>Medium</h3>
                                <p>Minor bugs, cosmetic issues, feature requests</p>
                            </div>
                        </div>
                    </div>
                </div>
            );
        } else {
            return (
                <div className="page-content-main">
                    <h1>Developers</h1>
                    <p className="intro">Resources and tools for Psychy Linux developers and contributors.</p>

                    <div className="overview-grid">
                        <div className="overview-card-large">
                            <GitBranch size={48} />
                            <h2>Git Repository</h2>
                            <p>Access the source code, contribute to development, and collaborate with the community.</p>
                        </div>

                        <div className="overview-card-large">
                            <Bug size={48} />
                            <h2>Bug Tracker</h2>
                            <p>Report bugs, track issues, and help improve the stability of Psychy Linux.</p>
                        </div>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="page-template">
            <Navigation />
            <div className="page-container">
                {renderContent()}
            </div>
        </div>
    );
};

export default Developers;
