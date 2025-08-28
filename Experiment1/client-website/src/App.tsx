import React, { useState } from 'react';
import ExampleComponent from './components/ExampleComponent';
import './styles/main.css';

const App: React.FC = () => {
    const [page, setPage] = useState<'home' | 'portfolio' | 'contact'>('home');

    return (
        <div className="app-container">

            <nav className="navbar">
                <h2 onClick={() => setPage('home')}>Client Website</h2>
                <div className="nav-btn-group">
                    <button className="nav-btn" onClick={() => setPage('home')}>Home</button>
                    <button className="nav-btn" onClick={() => setPage('portfolio')}>Portfolio</button>
                    <button className="nav-btn" onClick={() => setPage('contact')}>Contact</button>
                </div>
            </nav>

            <main>
               {page === 'home' && (
    <div className="home-page">
        <div className="home-container">
            <header className="home-header">
                <h1>Welcome to Our Client Website</h1>
                <p>We specialize in delivering high-quality solutions to meet your business and personal needs.</p>
            </header>

            <section className="home-section">
                <h2>Our Services</h2>
                <ul>
                    <li>🌐 Web Development – Responsive and modern websites</li>
                    <li>📱 App Development – Mobile-first, user-friendly apps</li>
                    <li>🎨 UI/UX Design – Creative and intuitive user experiences</li>
                    <li>📊 Data Solutions – Analytics and dashboards for smarter decisions</li>
                </ul>
            </section>
        </div>
    </div>
)}

                {/* Portfolio and Contact remain same */}
                {page === 'portfolio' && (
                    <div className="portfolio-page">
                        <h1 className="portfolio-title">Portfolio</h1>
                        <div className="profile-card">
                            <img 
                                src="/Screenshot 2025-08-22 221121.jpg" 
                                alt="Profile" 
                                className="profile-img"
                            />
                            <h3 className="profile-name">Tejaswini</h3>
                            <p className="profile-info">
                                <strong>Age:</strong> 21<br />
                                <strong>Location:</strong> Erode, Tamil Nadu, India<br />
                                <strong>Email:</strong> tejaswini@email.com
                            </p>
                            
                            <div className="profile-details">
                                <div>
                                    <strong>Education:</strong>
                                    <ul>
                                        <li>Bachelor’s in Computer Science, XYZ University (2022 - Present)</li>
                                        <li>High School, ABC School (2019 - 2021)</li>
                                    </ul>
                                </div>

                                <div>
                                    <strong>Skills:</strong>
                                    <ul>
                                        <li>React.js</li>
                                        <li>JavaScript</li>
                                        <li>HTML &amp; CSS</li>
                                        <li>UI/UX Design</li>
                                    </ul>
                                </div>

                                <div>
                                    <strong>Hobbies:</strong>
                                    <ul>
                                        <li>Reading</li>
                                        <li>Photography</li>
                                        <li>Traveling</li>
                                    </ul>
                                </div>
                            </div>

                            <a 
                                href="https://www.linkedin.com/in/your-linkedin-profile" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="linkedin-btn"
                            >
                                Connect on LinkedIn
                            </a>
                        </div>
                    </div>
                )}

                {page === 'contact' && (
                    <div className="contact-page">
                        <h1 className="contact-title">Contact Us</h1>
                        <form className="contact-form">
                            <label>
                                Name:
                                <input type="text" name="name" placeholder="Enter your name" required />
                            </label>
                            <label>
                                Email:
                                <input type="email" name="email" placeholder="Enter your email" required />
                            </label>
                            <label>
                                Message:
                                <textarea name="message" placeholder="Write your message" rows={4} required></textarea>
                            </label>
                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>
                )}
            </main>

            <footer className="footer">
                &copy; {new Date().getFullYear()} Client Name. All rights reserved.
            </footer>
        </div>
    );
};

export default App;
