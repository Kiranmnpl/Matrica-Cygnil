import { Calendar, User, Tag } from 'lucide-react';
import Navigation from '../components/Navigation';
import './Blog.css';

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            title: 'Psychy Linux 2024.1 Release',
            excerpt: 'Announcing the latest release of Psychy Linux with new tools, updated kernel, and improved performance.',
            author: 'Psychy Team',
            date: 'March 15, 2024',
            category: 'Release',
            readTime: '5 min read'
        },
        {
            id: 2,
            title: 'Top 10 Network Scanning Techniques',
            excerpt: 'Learn the most effective network scanning techniques using Nmap and other powerful tools included in Psychy Linux.',
            author: 'John Security',
            date: 'March 10, 2024',
            category: 'Tutorial',
            readTime: '8 min read'
        },
        {
            id: 3,
            title: 'Web Application Testing Best Practices',
            excerpt: 'A comprehensive guide to web application security testing using Burp Suite, OWASP ZAP, and SQLMap.',
            author: 'Sarah Pentester',
            date: 'March 5, 2024',
            category: 'Tutorial',
            readTime: '12 min read'
        },
        {
            id: 4,
            title: 'Psychy NetHunter Update',
            excerpt: 'New features and improvements in the latest Psychy NetHunter release for mobile penetration testing.',
            author: 'Mobile Team',
            date: 'February 28, 2024',
            category: 'Update',
            readTime: '6 min read'
        },
        {
            id: 5,
            title: 'Password Cracking Guide',
            excerpt: 'Master password cracking techniques with John the Ripper and Hashcat in this detailed tutorial.',
            author: 'David Hacker',
            date: 'February 20, 2024',
            category: 'Tutorial',
            readTime: '15 min read'
        },
        {
            id: 6,
            title: 'Wireless Security Assessment',
            excerpt: 'Complete guide to wireless network security testing using Aircrack-ng and other wireless tools.',
            author: 'Wireless Expert',
            date: 'February 15, 2024',
            category: 'Guide',
            readTime: '10 min read'
        }
    ];

    const categories = ['All', 'Release', 'Tutorial', 'Update', 'Guide', 'News'];

    return (
        <div className="blog-page">
            <Navigation />
            <div className="blog-hero">
                <div className="blog-hero-content">
                    <h1>Psychy Linux Blog</h1>
                    <p>Latest news, tutorials, and updates from the Psychy Linux community</p>
                </div>
            </div>

            <div className="blog-container">
                <div className="blog-sidebar">
                    <div className="sidebar-section">
                        <h3>Categories</h3>
                        <ul className="category-list">
                            {categories.map((category, index) => (
                                <li key={index} className={index === 0 ? 'active' : ''}>
                                    {category}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h3>Recent Posts</h3>
                        <ul className="recent-posts">
                            {blogPosts.slice(0, 4).map((post) => (
                                <li key={post.id}>
                                    <a href="#">{post.title}</a>
                                    <span>{post.date}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="sidebar-section newsletter">
                        <h3>Newsletter</h3>
                        <p>Subscribe to get the latest updates</p>
                        <input type="email" placeholder="Your email" />
                        <button>Subscribe</button>
                    </div>
                </div>

                <div className="blog-content">
                    <div className="blog-grid">
                        {blogPosts.map((post) => (
                            <article key={post.id} className="blog-card">
                                <div className="blog-card-header">
                                    <span className="blog-category">{post.category}</span>
                                    <span className="blog-read-time">{post.readTime}</span>
                                </div>
                                <h2>{post.title}</h2>
                                <p>{post.excerpt}</p>
                                <div className="blog-meta">
                                    <div className="meta-item">
                                        <User size={16} />
                                        <span>{post.author}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Calendar size={16} />
                                        <span>{post.date}</span>
                                    </div>
                                </div>
                                <button className="read-more">Read More →</button>
                            </article>
                        ))}
                    </div>

                    <div className="pagination">
                        <button className="pagination-btn">Previous</button>
                        <button className="pagination-btn active">1</button>
                        <button className="pagination-btn">2</button>
                        <button className="pagination-btn">3</button>
                        <button className="pagination-btn">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blog;
