import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import './Navigation.css';
import psychy from '../../matrica-network-site/assets/psychy.png'


const Navigation = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    const menuItems = [
        { title: 'GET PSYCHY', path: '/get-psychy' },
        { title: 'BLOG', path: '/blog' },
        {
            title: 'DOCUMENTATION',
            path: '/documentation',
            submenu: [
                { title: 'Document Pages', path: '/documentation/doc-pages' },
                { title: 'Tools Documents', path: '/documentation/tools-doc' },
                { title: 'Wallpapers', path: '/documentation/wallpapers' },
            ]
        },
        {
            title: 'DEVELOPERS',
            path: '/developers',
            submenu: [
                { title: 'Git Repositories', path: '/developers/git-repo' },
                // { title: 'Bug Tracker', path: '/developers/bug-tracker' }
            ]
        },
        {
            title: 'COMMUNITY',
            path: '/community',
            submenu: [
                { title: 'Discord', path: '/community/discord' },
                { title: 'Reddit', path: '/community/reddit' }
            ]
        },
        {
            title: 'ABOUT',
            path: '/about',
            submenu: [
                { title: 'Psychy Linux Overview', path: '/about/overview' },
                { title: 'Partnerships', path: '/about/partnerships' },
                { title: 'Support', path: '/about/support' },
                { title: 'FAQs', path: '/about/faqs' }
            ]
        }
    ];

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
        setActiveDropdown(null);
    };

    const toggleDropdown = (index) => {
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    const handleMouseLeave = () => {
        if (!mobileMenuOpen) {
            setActiveDropdown(null);
        }
    };

    return (
        <nav className="psychy-navbar">
            <div className="psychy-nav-container">
                <Link to="/psychy" className="psychy-nav-logo">
                    <img src={psychy} alt="Psychy Logo" className='psychy-logo' />
                    <p className='psychy-nav-slogan'>- Built For Your world, made for you.</p>
                </Link>

                <ul className={`psychy-nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    {menuItems.map((item, index) => (
                        <li key={index} className="psychy-nav-item">
                            {item.submenu ? (
                                <div
                                    className="psychy-dropdown"
                                    onMouseEnter={() => !mobileMenuOpen && setActiveDropdown(index)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <div className="psychy-nav-link-wrapper">
                                        <span
                                            className="psychy-nav-link"
                                            onClick={() => mobileMenuOpen && toggleDropdown(index)}
                                        >
                                            {item.title}
                                            <ChevronDown className={`psychy-dropdown-arrow ${activeDropdown === index ? 'rotate' : ''}`} size={12} />
                                        </span>
                                    </div>
                                    <ul className={`psychy-dropdown-menu ${activeDropdown === index ? 'show' : ''}`}>
                                        {item.submenu.map((subItem, subIndex) => (
                                            <li key={subIndex}>
                                                <Link
                                                    to={subItem.path}
                                                    className="psychy-dropdown-link"
                                                    onClick={() => {
                                                        setMobileMenuOpen(false);
                                                        setActiveDropdown(null);
                                                    }}
                                                >
                                                    {subItem.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <Link
                                    to={item.path}
                                    className="psychy-nav-link"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.title}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div
                    className={`psychy-nav-toggle ${mobileMenuOpen ? 'active' : ''}`}
                    onClick={toggleMobileMenu}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
