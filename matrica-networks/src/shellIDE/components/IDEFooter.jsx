import React from 'react'
import "./IDEFooter.css";

const IDEFooter = () => {
    return (
        <footer className="IDE-footer">
            <div className="IDE-footer-container">
                <div className="IDE-footer-left">
                    <p className="IDE-footer-copyright">© 2025 Shell IDE.</p>
                    <p className="IDE-footer-email">help@shellide.com</p>
                    <p className="IDE-footer-disclaimer">
                        Educational demo only. Not affiliated with ByteDance's Shell AI.
                    </p>
                </div>

                <div className="IDE-footer-right">
                    <div className="IDE-footer-section">
                        <h4 className="IDE-footer-heading">Navigation</h4>
                        <a href="#shell-vs-cursor" className="IDE-footer-link">Shell IDE Vs Cursor IDE</a>
                        <a href="#ai-comparison" className="IDE-footer-link">AI IDE Comparison</a>
                    </div>

                    <div className="IDE-footer-section">
                        <a href="#dreamactor" className="IDE-footer-link">dreamactor-m1</a>
                        <a href="#wan" className="IDE-footer-link">Wan 2.1 AI</a>
                        <a href="#a2a" className="IDE-footer-link">A2A MCP</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default IDEFooter;