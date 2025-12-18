import React from 'react'
import "./footer.css"
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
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
                        <li><Link to="/legals/cookiepolicy">Cookie Policy</Link></li>
                        <li><Link to="/legals/privacypolicy">Privacy Policy</Link></li>
                        <li><Link to="/legals/trademark">Trademark Policy</Link></li>
                        <li><Link to="/legals/dataretension">Data Retension</Link></li>
                        <li><Link to="/legals/tos">Terms of Service </Link></li>
                        <li><Link to="/legals/eula">End-User License Agreement</Link></li>
                        <li><Link to="/legals/securitypolicy">Security Policy</Link></li>
                        <li><Link to="/legals/updateandsupport"> Support</Link></li>

                    </ul>
                </div>
            </div>
            <p className="psychy-copyright">© Copyrights 2025 Matrica Networks Pvt Ltd All rights reserved</p>
        </footer>
    )
}

export default Footer
