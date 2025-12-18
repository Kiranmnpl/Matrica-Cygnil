import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './IDEDocumentation.css';
import IDEHeader from '../components/IDEHeader';
import IDEFooter from '../components/IDEFooter';

const IDEDocumentation = () => {

    const [selectedItem, setSelectedItem] = useState('what-is-shell');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const documentationStructure = [
        {
            category: 'GETTING STARTED',
            items: [
                {
                    id: 'what-is-shell',
                    title: 'What is Shell IDE?',
                    content: `Shell IDE is your powerful AI-powered code editor from ByteDance, featuring Claude 3.5 and GPT-4 integration. It's designed to be your coding companion, offering AI-assisted features like code completion, intelligent suggestions, and agent-based programming capabilities. When developing with Shell IDE, you can collaborate with AI to boost your productivity.

Features include:
- Real-time code suggestions
- AI-powered code completion
- Intelligent error detection
- Multi-language support
- Seamless GitHub integration
- Built-in project management tools`
                },
                {
                    id: 'setup-shell',
                    title: 'How to Set Up Shell',
                    content: `Setting up Shell IDE is quick and easy. Follow these steps:

1. Download Shell IDE from our official website
2. Run the installer and follow the setup wizard
3. Choose your preferred language and theme
4. Sign in with your GitHub account (optional)
5. Configure your IDE preferences
6. Start coding with AI assistance

System Requirements:
- macOS 10.15+ or Windows 10/11
- Intel Core i5/Apple M1 or better
- 8GB RAM minimum (16GB recommended)
- 2GB available storage space
- OpenGL 2.0 compatible graphics
- Internet connection required (5 Mbps+)`
                },
                {
                    id: 'manage-projects',
                    title: 'How to Manage Projects in Shell IDE',
                    content: `Project management in Shell IDE is intuitive and powerful:

Creating a Project:
1. Click File > New Project
2. Select project type (Web, Desktop, Mobile, etc.)
3. Choose a template or start from scratch
4. Configure project settings
5. Initialize with Git (recommended)

Managing Files:
- Use the Explorer panel to navigate your project structure
- Drag and drop files to organize your workspace
- Right-click for context menu options
- Create folders and sub-projects easily

Version Control:
- Built-in Git integration
- Commit, push, and pull directly from the IDE
- View file history and diffs
- Resolve merge conflicts with AI assistance`
                },
                {
                    id: 'manage-extensions',
                    title: 'How to Manage Extensions in Shell IDE',
                    content: `Extensions expand Shell IDE's functionality:

Installing Extensions:
1. Click the Extensions icon in the sidebar
2. Search for desired extensions
3. Click Install
4. Extensions activate automatically

Popular Extensions:
- Language support packages
- Theme and icon packs
- Code formatters and linters
- Git and GitHub tools
- Docker and DevOps tools
- Database management tools

Recommended Extensions:
- Prettier (code formatter)
- ESLint (JavaScript linter)
- GitLens (Git integration)
- Python extension (for Python development)
- Docker (container management)

Managing Extensions:
- Disable/enable extensions as needed
- Update to latest versions
- Configure extension settings
- Share your extension list with team members`
                }
            ]
        },
        {
            category: 'SHELL BUILDER',
            items: [
                {
                    id: 'what-is-builder',
                    title: 'What is Shell Builder?',
                    content: `Shell Builder is an AI-powered feature that automatically generates project scaffolding and boilerplate code based on your requirements.

Key Features:
- Intelligent project generation
- Framework and library selection
- Configuration automation
- Best practices implementation
- Code optimization suggestions

Benefits:
- Save development time
- Start with production-ready code
- Follow industry best practices
- Reduce setup complexity
- Accelerate project launch

Supported Frameworks:
- React, Vue, Angular
- Node.js, Django, Flask
- Next.js, Nuxt.js
- Express.js, FastAPI
- Spring Boot, Laravel`
                }
            ]
        },
        {
            category: 'SHELL IDE CHAT',
            items: [
                {
                    id: 'side-chat',
                    title: 'How to Use Side Chat in Shell',
                    content: `Side Chat is Shell's AI assistant panel that helps you with coding questions and explanations.

Accessing Side Chat:
1. Click the Chat icon in the sidebar
2. Or press Ctrl+Shift+I (Windows) / Cmd+Shift+I (Mac)

Using Chat:
- Ask coding questions
- Request code explanations
- Get debugging help
- Learn best practices
- Generate code snippets
- Refactor existing code

Tips:
- Be specific with your questions
- Include code context when possible
- Use markdown for formatted messages
- Reference selected code with @ symbol
- Save useful conversations`
                },
                {
                    id: 'inline-chat',
                    title: 'How to Use Inline Chat in Shell',
                    content: `Inline Chat lets you interact with AI directly in your code editor.

Activating Inline Chat:
1. Select code or place cursor
2. Press Ctrl+I (Windows) / Cmd+I (Mac)
3. Type your request

Common Use Cases:
- Generate code from descriptions
- Refactor code segments
- Fix bugs and errors
- Optimize performance
- Add comments and documentation

Working with Inline Chat:
- Preview suggestions before applying
- Accept or reject changes
- Modify suggestions further
- Undo unwanted changes
- Learn from AI explanations`
                }
            ]
        },
        {
            category: 'SHELL CONTEXT',
            items: [
                {
                    id: 'context-overview',
                    title: 'What is Shell Context?',
                    content: `Shell Context helps the AI assistant understand your project structure and codebase for better suggestions.

Context Features:
- Automatic project analysis
- File relationship mapping
- Dependency tracking
- Configuration file detection
- Architecture understanding

Configuring Context:
1. Go to Settings > AI > Context
2. Select files/folders for AI analysis
3. Configure context depth
4. Set priority for important files

Best Practices:
- Include all essential project files
- Exclude node_modules and build directories
- Keep context size reasonable
- Update context when changing structure
- Review context settings periodically`
                }
            ]
        },
        {
            category: 'SHELL MULTIMODAL INPUT',
            items: [
                {
                    id: 'multimodal-input',
                    title: 'How to Use Multimodal Input in Shell',
                    content: `Multimodal input allows you to communicate with the AI using text, images, and more.

Types of Input:
- Text descriptions
- Screenshots
- Code snippets
- Design mockups
- Error messages

Using Images with AI:
1. Open Chat or Inline Chat
2. Click the attachment icon
3. Select image file
4. Ask questions about the image
5. AI analyzes and responds

Examples:
- Upload screenshot to debug UI issues
- Share design mockup to generate HTML/CSS
- Show error message for quick fixes
- Capture console output for analysis

Benefits:
- Faster communication
- Better context understanding
- Visual problem-solving
- Design-to-code workflows
- Streamlined debugging process`
                }
            ]
        },
        {
            category: 'SHELL AUTO COMPLETION',
            items: [
                {
                    id: 'auto-completion',
                    title: 'How to Use Auto Completion in Shell',
                    content: `Auto Completion accelerates your coding by predicting and completing your code.

Features:
- Code suggestions as you type
- Function and variable completion
- Import statement generation
- Code snippet insertion
- Multi-line completion

Activating Suggestions:
- Type naturally, suggestions appear automatically
- Press Ctrl+Space (Windows) / Cmd+Space (Mac) to force suggestions
- Arrow keys to navigate suggestions
- Enter to accept, Esc to dismiss

Customization:
1. Go to Settings > Editor > Completion
2. Adjust trigger characters
3. Set minimum character requirement
4. Enable/disable specific suggestion types
5. Configure suggestion timeout

Best Practices:
- Review suggestions before accepting
- Learn keyboard shortcuts
- Customize for your workflow
- Keep completions contextual
- Report incorrect suggestions`
                }
            ]
        },
        {
            category: 'SHELL SOURCE CONTROL',
            items: [
                {
                    id: 'source-control',
                    title: 'How to Use Source Control in Shell',
                    content: `Shell IDE has integrated Git support for version control workflows.

Basic Git Operations:
- Initialize repository: File > Initialize Repository
- Stage changes: Click + button next to files
- Commit: Write message and click Commit
- Push/Pull: Use SCM panel buttons

Branches:
- Create new branch from current branch
- Switch between branches easily
- Merge branches with conflict resolution
- Delete merged branches

Working with GitHub:
1. Sign in to GitHub from Shell IDE
2. Clone repositories directly
3. Push commits to remote
4. Create and review pull requests
5. Manage issues and projects

Advanced Features:
- Interactive rebase
- Stash changes temporarily
- Cherry-pick commits
- View commit history with visualization
- AI-assisted commit messages`
                }
            ]
        },
        {
            category: 'SHELL IDE SETTINGS',
            items: [
                {
                    id: 'general-settings',
                    title: 'How to Configure General Settings in Shell IDE',
                    content: `Configure Shell IDE to match your preferences and workflow.

Access Settings:
1. Click File > Preferences > Settings
2. Or press Ctrl+, (Windows) / Cmd+, (Mac)

General Settings:
- Theme (Light/Dark/System)
- Font and font size
- Editor indentation
- Line wrap preferences
- Auto-save behavior
- File encoding

Workspace Settings:
- Default file location
- Recent projects
- Excluded folders
- Trust settings
- Profile management

Advanced Options:
- Telemetry settings
- Update preferences
- Extension security
- Backup configuration
- Reset to defaults`
                },
                {
                    id: 'ai-settings',
                    title: 'How to Configure AI Settings in Shell IDE',
                    content: `Customize AI features to enhance your development experience.

AI Model Selection:
1. Go to Settings > AI > Model
2. Choose Claude 3.5 or GPT-4
3. Configure model preferences

AI Behavior:
- Response verbosity level
- Code generation style
- Explanation depth
- Suggestion aggressiveness
- Error handling approach

Privacy Settings:
- Code sharing preferences
- Data collection options
- Offline mode settings
- Cache management
- API key configuration

Performance Tuning:
- Response timeout settings
- Suggestion debouncing
- Context analysis depth
- Memory usage optimization
- Network optimization`
                },
                {
                    id: 'keyboard-shortcuts',
                    title: 'Keyboard Shortcuts in Shell IDE',
                    content: `Master Shell IDE with essential keyboard shortcuts.

Editor Shortcuts:
- Ctrl+S / Cmd+S: Save file
- Ctrl+Z / Cmd+Z: Undo
- Ctrl+Shift+Z / Cmd+Shift+Z: Redo
- Ctrl+X / Cmd+X: Cut
- Ctrl+C / Cmd+C: Copy
- Ctrl+V / Cmd+V: Paste
- Ctrl+F / Cmd+F: Find
- Ctrl+H / Cmd+H: Find and Replace

Navigation:
- Ctrl+P / Cmd+P: Quick file open
- Ctrl+G / Cmd+G: Go to line
- Ctrl+/ : Toggle sidebar
- Ctrl+J / Cmd+J: Toggle panel
- Alt+Arrow: Navigate panes

AI Commands:
- Ctrl+I / Cmd+I: Inline Chat
- Ctrl+Shift+I / Cmd+Shift+I: Side Chat
- Ctrl+Shift+A / Cmd+Shift+A: AI Commands palette

Customization:
- Go to Settings > Keyboard Shortcuts
- Search for any command
- Edit shortcut binding
- Export/import shortcuts`
                }
            ]
        }
    ];

    const getCurrentContent = () => {
        for (const section of documentationStructure) {
            for (const item of section.items) {
                if (item.id === selectedItem) {
                    return item;
                }
            }
        }
        return null;
    };

    const currentContent = getCurrentContent();

    return (
        <div className="IDE-documentation-page">
            <IDEHeader />

            <div className="IDE-documentation-container">
                <button
                    className="IDE-sidebar-toggle"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                    {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <aside className={`IDE-documentation-sidebar ${sidebarOpen ? 'open' : ''}`}>

                    <nav className="IDE-documentation-nav">
                        {documentationStructure.map((section, sectionIdx) => (
                            <div key={sectionIdx} className="IDE-doc-section">
                                <h3 className="IDE-section-title">{section.category}</h3>
                                <ul className="IDE-section-items">
                                    {section.items.map((item) => (
                                        <li key={item.id}>
                                            <button
                                                className={`IDE-doc-item ${selectedItem === item.id ? 'active' : ''}`}
                                                onClick={() => {
                                                    setSelectedItem(item.id);
                                                    setSidebarOpen(false);
                                                }}
                                            >
                                                {item.title}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </aside>

                <main className="IDE-documentation-content">
                    {currentContent ? (
                        <article className="IDE-content-article">
                            <h1>{currentContent.title}</h1>
                            <div className="IDE-article-body">
                                {currentContent.content.split('\n\n').map((paragraph, idx) => {
                                    if (paragraph.match(/^[-•]/m)) {
                                        const lines = paragraph.split('\n');
                                        return (
                                            <ul key={idx} className="IDE-content-list">
                                                {lines.map((line, lineIdx) => (
                                                    <li key={lineIdx}>{line.replace(/^[-•]\s*/, '')}</li>
                                                ))}
                                            </ul>
                                        );
                                    } else if (paragraph.match(/^\d+\./m)) {
                                        const lines = paragraph.split('\n');
                                        return (
                                            <ol key={idx} className="IDE-content-list">
                                                {lines.map((line, lineIdx) => (
                                                    <li key={lineIdx}>{line.replace(/^\d+\.\s*/, '')}</li>
                                                ))}
                                            </ol>
                                        );
                                    } else {
                                        return (
                                            <p key={idx} className="IDE-content-paragraph">
                                                {paragraph}
                                            </p>
                                        );
                                    }
                                })}
                            </div>
                        </article>
                    ) : (
                        <div className="IDE-no-content">Select an item from the menu</div>
                    )}
                </main>
            </div>

            <IDEFooter />
        </div>
    );
}

export default IDEDocumentation;
