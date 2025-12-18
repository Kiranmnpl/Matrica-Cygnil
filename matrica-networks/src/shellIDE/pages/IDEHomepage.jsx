
import { Code, Eye, Zap, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import './IDEHomepage.css';
import IDEHeader from '../components/IDEHeader';
import IDEFooter from '../components/IDEFooter';
import { useNavigate } from 'react-router-dom';

const IDEHomepage = () => {

    const [expandedFaq, setExpandedFaq] = useState(null);
    const toggleFaq = (index) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const navigate = useNavigate();

    const editorCards = [
        {
            name: 'Cursor',
            description: 'A modern IDE built from the ground up with AI integration.',
            pricing: [
                { tier: 'Hobby', price: 'Free' },
                { tier: 'Pro', price: '$20/month' },
                { tier: 'Business', price: '$40/user/month' }
            ],
            url: 'https://cursor.sh'
        },
        {
            name: 'GitHub Copilot',
            description: "GitHub's AI coding assistant",
            pricing: [
                { tier: 'Pro', price: '$10/month' },
                { tier: 'Business', price: '$19/user/month' },
                { tier: 'Enterprise', price: '$39/user/month' }
            ],
            url: 'https://github.com/features/copilot'
        },
        {
            name: 'Codeium Windsurf',
            description: 'Codeium Windsurf is the latest generation AI code assistance engine/model launched by Codeium.',
            pricing: [
                { tier: 'Pro', price: '$10' },
                { tier: 'Pro Ultimate', price: '$60' }
            ],
            url: 'https://codeium.com/windsurf'
        },
        {
            name: 'Shell IDE',
            description: 'Feature-rich AI-powered IDE with Claude 3.5 and GPT-4 integration.',
            pricing: [
                { tier: 'All Features', price: 'Free', highlight: true }
            ],
            url: 'https://shellide.com',
            highlight: true
        },
        {
            name: 'Tabnine',
            description: 'AI-driven code completion tool supporting multiple programming languages.',
            pricing: [
                { tier: 'Dev', price: '$9' },
                { tier: 'Enterprise', price: '$39/month' }
            ],
            url: 'https://www.tabnine.com'
        },
        {
            name: 'Replit',
            description: 'Powerful online IDE supporting over 50 programming languages with real-time collaboration features.',
            pricing: [
                { tier: 'Replit Core', price: '$25/month' },
                { tier: 'Teams', price: '$40/month' }
            ],
            url: 'https://replit.com'
        },
        {
            name: 'Amazon CodeWhisperer',
            description: "AWS's AI coding companion specializing in AWS services and APIs.",
            pricing: [
                { tier: 'Personal', price: 'Free' },
                { tier: 'Pro Tier', price: '$19/user/month' }
            ],
            url: 'https://aws.amazon.com/codewhisperer'
        },
        {
            name: 'Bolt.new AI',
            description: 'An online AI development platform by StackBlitz combining AI programming and WebContainers for rapid web project development.',
            pricing: [
                { tier: 'Personal', price: '$20/month' },
                { tier: 'Team', price: '$60/month' }
            ],
            url: 'https://bolt.new'
        }
    ];

    const newsArticles = [
        {
            title: 'ByteDance Launches Shell: A New AI-Powered IDE',
            description: 'ByteDance has unveiled Shell, a VSCode-based IDE with unlimited free access to GPT-4o and Claude-3.5-Sonnet. Built on the VSCode framework with a modernized UI inspired by JetBrains Fleet, Shell offers seamless plugin compatibility and powerful AI-assisted coding features. While currently Mac-exclusive, a Windows version is in development. The launch has sparked discussions about security, privacy, and ByteDance\'s role in the developer tools space.',
            date: '2025-2-17'
        },
        {
            title: 'Cursor vs Shell IDE: Which Should You Pick - Pay for Speed or Go Free?',
            description: 'A detailed comparison between Cursor and Shell IDE reveals distinct advantages for different developers. Cursor, built on VS Code, excels in handling complex projects with powerful AI features but requires a subscription for premium capabilities. Shell IDE, ByteDance\'s new offering, provides free access to advanced AI models and multi-language support, though currently Mac-exclusive. While Cursor appeals to professional developers with its robust performance and extensive plugin ecosystem, Shell attracts users with its free tier and innovative features like image-to-code conversion. The choice ultimately depends on project needs, budget constraints, and platform preferences.',
            date: '2025-2-5',
            highlight: true
        },
        {
            title: 'How Shell IDE Became a Lightweight and Beautiful "Developer-Friendly IDE"',
            description: 'A deep dive into how Shell IDE achieves its lightweight performance through fast startup, instant loading, step-by-step project decomposition, and a restrained plugin ecosystem. The article explores ByteDance\'s "Philosophy of Subtraction" in memory optimization and interface design, including native multilingual support, minimalist interaction logic, and emotional design elements that make Shell a "programmer\'s aesthetic savior".',
            date: '2025-1-26'
        },
        {
            title: 'How Does Shell IDE Seamlessly Integrate with GitHub?',
            description: 'A detailed introduction to how Shell IDE seamlessly integrates with GitHub, including core features like project cloning, publishing, version control, and AI-assisted commit message optimization to help developers manage GitHub projects more efficiently.',
            date: '2025-1-26'
        },
        {
            title: 'Shell AI Now Supports Windows – Free Download Available!',
            description: 'ByteDance\'s AI-powered coding tool, Shell, has just launched its Windows version! Originally available only on macOS, Shell now supports Windows 10 and Windows 11, bringing its powerful AI-assisted development capabilities to a broader audience. The Windows version includes unlimited free access to GPT-4o and Claude-3.5-Sonnet, Builder Mode for automated project generation, and multi-modal interaction features. Download the free Windows version today!',
            date: '2025-1-23'
        }
    ];

    const faqs = [
        {
            question: 'What makes Shell IDE different from other AI coding tools?',
            answer: 'Shell IDE stands out by offering unlimited free access to both GPT-4 and Claude 3.5, comprehensive IDE features, and seamless GitHub integration - all completely free.'
        },
        {
            question: 'Is Shell IDE really free? What\'s the catch?',
            answer: 'Yes, Shell IDE is completely free with no hidden costs. As a ByteDance product, it is committed to making advanced AI coding tools accessible to all developers.'
        },
        {
            question: 'Which operating systems does Shell IDE support?',
            answer: 'Currently, Shell IDE is available for macOS, with Windows support coming in late February 2025. Linux support is planned for future releases.'
        },
        {
            question: 'Can I use my existing VSCode extensions with Shell IDE?',
            answer: 'Yes! Shell IDE is built on VSCode and supports most VSCode extensions. You can easily import your existing VSCode settings and extensions.'
        },
        {
            question: 'How does the AI assistant work offline?',
            answer: 'While core IDE features work offline, the AI assistant requires an internet connection to access GPT-4 and Claude 3.5. We ensure minimal latency through optimized API calls.'
        }
    ];

    return (
        <div className="IDE-homepage">
            <IDEHeader />

            <section className="IDE-hero-section">
                <div className="IDE-hero-content">
                    <h1 className="IDE-hero-title">ShellIDE</h1>
                    <p className="IDE-hero-description">
                        ShellIDE is an AI-powered coding partner with comprehensive IDE features,
                        real-time AI assistance, and intelligent code generation capabilities
                    </p>
                    <div className="IDE-hero-buttons">
                        <button className="IDE-btn IDE-btn-primary" onClick={() => navigate("/shellIDE/documentation")}>
                            Get Started
                        </button>
                        <button className="IDE-btn IDE-btn-secondary" onClick={() => navigate("/shellIDE/download")}>
                            Shell IDE Download
                        </button>
                    </div>
                    <div className="IDE-hero-models">
                        <p className="IDE-models-title">
                            Built-in Models <span className="IDE-models-badge">(Builder available)</span>
                        </p>
                        <div className="IDE-models-list">
                            <span className="IDE-model-tag">Claude-3.5-Sonnet</span>
                            <span className="IDE-model-tag">Claude-3.7-Sonnet</span>
                            <span className="IDE-model-tag">DeepSeek-Reasoner(R1)</span>
                            <span className="IDE-model-tag">DeepSeek-Chat(v3)</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="IDE-features-section">
                <div className="IDE-features-grid">
                    <div className="IDE-feature-card">
                        <div className="IDE-feature-icon">
                            <Code size={32} />
                            <h3 className="IDE-feature-title">Comprehensive IDE Features</h3>
                        </div>
                        <p className="IDE-feature-description">
                            Full IDE functionality including code editing, project management,
                            extensions, version control and more
                        </p>
                    </div>

                    <div className="IDE-feature-card">
                        <div className="IDE-feature-icon">
                            <Eye size={32} />

                            <h3 className="IDE-feature-title">AI-Powered Assistant</h3>
                        </div>
                        <p className="IDE-feature-description">
                            Chat with AI to get help with coding questions, explanations, comments,
                            error fixes and real-time code suggestions
                        </p>
                    </div>

                    <div className="IDE-feature-card">
                        <div className="IDE-feature-icon">
                            <Zap size={32} />

                            <h3 className="IDE-feature-title">Intelligent Code Generation</h3>
                        </div>
                        <p className="IDE-feature-description">
                            Generate code snippets and complete projects by describing your needs
                            in natural language to the AI assistant
                        </p>
                    </div>
                </div>
            </section>

            <section className="IDE-news-section">
                <h2 className="IDE-section-title">Latest News</h2>
                <div className="IDE-news-grid">
                    {newsArticles.map((article, index) => (
                        <div key={index} className="IDE-news-card">
                            <h3 className="IDE-news-title">{article.title}</h3>
                            <p className="IDE-news-description">{article.description}</p>
                            <p className="IDE-news-date">
                                <span className="IDE-date-icon">●</span> {article.date}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="IDE-editors-section">
                <h2 className="IDE-section-title">
                    Popular <span className="title-highlight">AI Editor</span> Navigation
                </h2>
                <p className="IDE-section-subtitle">
                    One-stop comparison of mainstream AI editors' features and pricing to help
                    you quickly choose the right tool
                </p>
                <div className="IDE-editors-grid">
                    {editorCards.map((editor, index) => (
                        <div key={index} className="IDE-editor-card">
                            <div className="IDE-editor-header">
                                <h3 className="IDE-editor-name">{editor.name}</h3>
                                <a
                                    href={editor.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="IDE-editor-link"
                                >
                                    <ArrowUpRight size={24} />
                                </a>
                            </div>
                            <p className="IDE-editor-description">{editor.description}</p>
                            <div className="IDE-editor-pricing">
                                {editor.pricing.map((plan, idx) => (
                                    <div key={idx} className="IDE-pricing-row">
                                        <span className="IDE-pricing-tier">{plan.tier}</span>
                                        <span className={`IDE-pricing-price ${plan.highlight ? 'highlight' : ''}`}>
                                            {plan.price}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="IDE-faq-section">
                <h2 className="IDE-section-title">
                    Frequently Asked <span className="title-highlight">Questions</span>
                </h2>
                <div className="IDE-faq-container">
                    {faqs.map((faq, index) => (
                        <div key={index} className="IDE-faq-item">
                            <button
                                className={`IDE-faq-question ${expandedFaq === index ? 'active' : ''}`}
                                onClick={() => toggleFaq(index)}
                            >
                                <span className="IDE-faq-q">Q:</span> {faq.question}
                            </button>
                            {expandedFaq === index && (
                                <div className="IDE-faq-answer">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <IDEFooter />
        </div>
    );
}

export default IDEHomepage;
