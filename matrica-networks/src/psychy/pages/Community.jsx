import { useLocation } from 'react-router-dom';
import { MessageCircle, Hash, Share2 } from 'lucide-react';
import Navigation from '../components/Navigation';
import './PageTemplate.css';

const Community = () => {
    const location = useLocation();
    const path = location.pathname;

    const renderContent = () => {
        if (path.includes('/support')) {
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
        } else if (path.includes('/discord')) {
            return (
                <div className="page-content-main">

                    <h1>Discord Community</h1>
                    <p className="intro">Join our active Discord community for real-time discussions and support.</p>

                    <div className="content-section">
                        <h2>Join Our Discord Server</h2>
                        <p>Connect with thousands of Psychy Linux users, security professionals, and developers in our Discord community.</p>
                        <div className="info-box">
                            <p><strong>Discord Server:</strong> discord.gg/psychylinux</p>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Available Channels</h2>
                        <div className="channel-list">
                            <div className="channel-item">
                                <h3>#general</h3>
                                <p>General discussions about Psychy Linux and security topics</p>
                            </div>
                            <div className="channel-item">
                                <h3>#support</h3>
                                <p>Get help with installation, configuration, and troubleshooting</p>
                            </div>
                            <div className="channel-item">
                                <h3>#tools</h3>
                                <p>Discuss pentesting tools and share tips and tricks</p>
                            </div>
                            <div className="channel-item">
                                <h3>#development</h3>
                                <p>Development discussions and contributions</p>
                            </div>
                            <div className="channel-item">
                                <h3>#announcements</h3>
                                <p>Official announcements and release notes</p>
                            </div>
                            <div className="channel-item">
                                <h3>#showcase</h3>
                                <p>Share your setups, projects, and achievements</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Community Guidelines</h2>
                        <ul>
                            <li>Be respectful and professional at all times</li>
                            <li>No spam, advertising, or self-promotion</li>
                            <li>Keep discussions relevant to the channel topic</li>
                            <li>Do not share illegal or malicious content</li>
                            <li>Help maintain a welcoming environment for all</li>
                        </ul>
                    </div>
                </div>
            );
        } else if (path.includes('/reddit')) {
            return (
                <div className="page-content-main">

                    <h1>Reddit Community</h1>
                    <p className="intro">Join the discussion on our official Reddit community.</p>

                    <div className="content-section">
                        <h2>r/PsychyLinux</h2>
                        <p>Our official subreddit is a great place to share news, ask questions, and engage with the Psychy Linux community.</p>
                        <div className="info-box">
                            <p><strong>Subreddit:</strong> reddit.com/r/PsychyLinux</p>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>What to Expect</h2>
                        <div className="grid-2">
                            <div className="info-card">
                                <h3>News & Updates</h3>
                                <p>Stay informed about the latest releases, features, and announcements.</p>
                            </div>
                            <div className="info-card">
                                <h3>Tutorials & Guides</h3>
                                <p>Community-created tutorials and step-by-step guides.</p>
                            </div>
                            <div className="info-card">
                                <h3>Questions & Answers</h3>
                                <p>Ask questions and get help from experienced users.</p>
                            </div>
                            <div className="info-card">
                                <h3>Show & Tell</h3>
                                <p>Share your projects, setups, and success stories.</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <h2>Subreddit Rules</h2>
                        <ul>
                            <li>Posts must be related to Psychy Linux or security topics</li>
                            <li>No piracy, illegal activities, or malicious content</li>
                            <li>Be respectful and follow Reddiquette</li>
                            <li>Use appropriate post flairs</li>
                            <li>Search before posting to avoid duplicates</li>
                            <li>No low-effort posts or memes (unless on designated days)</li>
                        </ul>
                    </div>

                    <div className="content-section">
                        <h2>Popular Topics</h2>
                        <p>Common discussions include tool recommendations, setup guides, certification advice, and troubleshooting help.</p>
                    </div>
                </div>
            );
        } else {
            return (
                <div className="page-content-main">
                    <h1>Community</h1>
                    <p className="intro">Connect with the Psychy Linux community across various platforms.</p>

                    <div className="overview-grid">


                        <div className="overview-card-large">
                            <Hash size={48} />
                            <h2>Discord</h2>
                            <p>Join our active Discord server for real-time chat and community engagement.</p>
                        </div>

                        <div className="overview-card-large">
                            <Share2 size={48} />
                            <h2>Reddit</h2>
                            <p>Participate in discussions and stay updated on our official subreddit.</p>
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

export default Community;
