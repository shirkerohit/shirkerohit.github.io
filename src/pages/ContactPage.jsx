import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { usePageMeta } from '../utils/pageMeta';

function formatIstTime() {
    return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    }).format(new Date());
}

const channels = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rohit-shirke/',
        handle: 'in/rohit-shirke',
        badge: 'Best for work',
        featured: true,
        description: 'Roles, architecture consulting, and professional collaborations.',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M0 0v24h24v-24H0zm8 19H5v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764S5.534 3.204 6.5 3.204 8.25 3.994 8.25 4.968 7.466 6.732 6.5 6.732zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.397-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
        ),
    },
    {
        label: 'X',
        href: 'https://x.com/rohit_p_shirke',
        handle: '@rohit_p_shirke',
        badge: null,
        featured: false,
        description: 'Quick thoughts, AI chatter, and casual conversations.',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 1.15h3.68l-8.03 9.18L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.59-9.82L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.23H4.3l13.31 17.42z" />
            </svg>
        ),
    },
    {
        label: 'GitHub',
        href: 'https://github.com/shirkerohit',
        handle: 'github.com/shirkerohit',
        badge: null,
        featured: false,
        description: 'Open-source packages, developer tools, and code in the wild.',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
        ),
    },
    {
        label: 'Medium',
        href: 'https://rohit-shirke.medium.com/',
        handle: 'rohit-shirke.medium.com',
        badge: null,
        featured: false,
        description: 'Long-form notes on software engineering, architecture, and AI.',
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.54 12a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 0 1 13.6 0zm7.46 0c0 3.53-1.52 6.39-3.39 6.39S14.22 15.53 14.22 12s1.52-6.39 3.39-6.39S21 8.47 21 12zm3.04 0c0 3.16-.53 5.72-1.18 5.72s-1.18-2.56-1.18-5.72.53-5.72 1.18-5.72 1.18 2.56 1.18 5.72z" />
            </svg>
        ),
    },
];

const topics = [
    'System architecture',
    'AI-native products & RAG',
    'Engineering leadership',
    'Open source tooling',
    'Speaking & writing',
];

export default function ContactPage({ theme, onToggleTheme }) {
    usePageMeta(
        'Contact | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        'Get in touch with Rohit Shirke - collaborations, engineering and AI conversations, and questions.',
        '/contact',
    );

    const [localTime, setLocalTime] = useState(formatIstTime);

    useEffect(() => {
        const id = window.setInterval(() => setLocalTime(formatIstTime()), 30000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <>
            <TopBar variant="inner" theme={theme} onToggleTheme={onToggleTheme} />
            <main className="contact-page">
                <section className="contact-hero" aria-labelledby="contact-title">
                    <p className="eyebrow">Contact</p>
                    <h1 id="contact-title" className="contact-title">Let&apos;s say <span>&quot;hello&quot;.</span></h1>
                    <p className="contact-lead">
                        Have a project in mind, a tricky architecture problem, or want to trade notes on AI and software? Pick a channel below - I read and reply to every message myself.
                    </p>
                    <div className="contact-meta">
                        <span className="contact-availability"><span className="contact-status-dot" aria-hidden="true" />Open to conversations &amp; collaborations</span>
                        <span className="contact-location">Mumbai, India · <time className="contact-local-time">{localTime}</time> IST</span>
                    </div>
                </section>

                <div className="contact-grid">
                    {channels.map((channel) => (
                        <a
                            key={channel.label}
                            className={channel.featured ? 'contact-channel is-featured' : 'contact-channel'}
                            href={channel.href}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <div className="contact-channel-top">
                                <span className="contact-channel-icon" aria-hidden="true">{channel.icon}</span>
                                <span className="contact-channel-arrow" aria-hidden="true">↗</span>
                            </div>
                            <div className="contact-channel-head">
                                <h2>{channel.label}</h2>
                                {channel.badge && <span className="contact-channel-badge">{channel.badge}</span>}
                            </div>
                            <p className="contact-channel-desc">{channel.description}</p>
                            <span className="contact-channel-handle">{channel.handle}</span>
                        </a>
                    ))}
                </div>

                <section className="contact-topics" aria-labelledby="contact-topics-label">
                    <h2 className="contact-topics-label" id="contact-topics-label">Good reasons to reach out</h2>
                    <div className="tag-list">
                        {topics.map((topic) => (
                            <span key={topic}>{topic}</span>
                        ))}
                    </div>
                </section>

                <div className="section-links contact-footer-links">
                    <Link className="secondary-link" to="/">← Back to home</Link>
                    <Link className="primary-link" to="/projects">Explore my projects</Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
