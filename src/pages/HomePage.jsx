import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TopBar from "../components/TopBar";
import ArticleCard from "../components/ArticleCard";
import LatestPosts from "../components/LatestPosts";
import Footer from "../components/Footer";

const HERO_COPY_TEXT =
    "I design and build software systems engineered for scale, reliability, and real-world impact.";

export default function HomePage({
    articles,
    loading,
    error,
    theme,
    onToggleTheme,
}) {
    const previewArticles = articles.slice(0, 5);
    const prefersReducedMotion =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [heroCopy, setHeroCopy] = useState(
        prefersReducedMotion ? HERO_COPY_TEXT : "",
    );

    useEffect(() => {
        // Primary title targeting all name variations
        const title =
            "Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist";
        const description =
            "Rohit Shirke - Senior Software Engineer | Solution Architect | AI Specialist, Mumbai, formerly with Shaadi.com. 10+ years experience building reliable web applications, backend systems, and AI-native products. LinkedIn Top Voice. 35K+ article views. Open-source maintainer with 5K+ installations. Browser extension & VS Code extension author.";

        document.title = title;
        const metaDescription = document.querySelector(
            'meta[name="description"]',
        );
        if (metaDescription) {
            metaDescription.setAttribute("content", description);
        }

        // Canonical URL - consolidate all name variations
        const canonicalLink = document.querySelector('link[rel="canonical"]');
        if (canonicalLink) {
            canonicalLink.setAttribute(
                "href",
                "https://shirkerohit.github.io/",
            );
        }

        // Open Graph
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) {
            ogTitle.setAttribute("content", title);
        }

        const ogDescription = document.querySelector(
            'meta[property="og:description"]',
        );
        if (ogDescription) {
            ogDescription.setAttribute("content", description);
        }

        // Twitter
        const twitterTitle = document.querySelector(
            'meta[name="twitter:title"]',
        );
        if (twitterTitle) {
            twitterTitle.setAttribute("content", title);
        }

        const twitterDescription = document.querySelector(
            'meta[name="twitter:description"]',
        );
        if (twitterDescription) {
            twitterDescription.setAttribute("content", description);
        }
    }, []);

    useEffect(() => {
        if (prefersReducedMotion) {
            return undefined;
        }

        let index = 0;
        const intervalId = window.setInterval(() => {
            index += 1;
            setHeroCopy(HERO_COPY_TEXT.slice(0, index));

            if (index >= HERO_COPY_TEXT.length) {
                window.clearInterval(intervalId);
            }
        }, 24);

        return () => window.clearInterval(intervalId);
    }, [prefersReducedMotion]);

    return (
        <>
            <TopBar
                variant="home"
                theme={theme}
                onToggleTheme={onToggleTheme}
            />
            <main id="top">
                <section className="hero">
                    <div className="hero-main">
                        <h1>
                            <span className="hero-greeting">Hi, I'm</span>
                            <span className="hero-name">Rohit Shirke</span>
                        </h1>
                        <p className="eyebrow">
                            Senior Software Engineer | Solution Architect | AI
                            Specialist
                        </p>
                        <p className="hero-copy">
                            <span className="sr-only">{HERO_COPY_TEXT}</span>
                            <span
                                className="hero-copy-sizer"
                                aria-hidden="true"
                            >
                                <span className="terminal-prompt">&gt;</span>
                                {HERO_COPY_TEXT}
                                <span className="typing-caret" />
                            </span>
                            <span className="hero-copy-live" aria-hidden="true">
                                <span className="terminal-prompt">&gt;</span>
                                <span>{heroCopy}</span>
                                <span
                                    className="typing-caret"
                                    aria-hidden="true"
                                />
                            </span>
                        </p>
                    </div>
                    <aside
                        className="hero-rail field-notes"
                        aria-label="Field notes"
                    >
                        <div className="rail-block">
                            <span className="rail-label">Current Focus</span>
                            <ul>
                                <li>AI-native systems</li>
                                <li>RAG & evaluation</li>
                                <li>Agentic workflows</li>
                                <li>System Architecture</li>
                            </ul>
                        </div>
                        <div className="rail-block">
                            <span className="rail-label">Based In</span>
                            <p>Mumbai, Maharashtra, India</p>
                        </div>
                    </aside>
                </section>

                <div className="home-content-grid">
                    <section id="about" className="section">
                        <div className="section-heading">
                            <p className="eyebrow">About Rohit Shirke</p>
                        </div>
                        <div className="about">
                            <p>
                                I'm a{" "}
                                <strong>
                                    {" "}
                                    Senior Software Engineer, Solution
                                    Architect{" "}
                                </strong>{" "}
                                and <strong> AI Specialist </strong> with{" "}
                                <strong>10+ years</strong> of experience
                                designing, building, and scaling complex
                                software systems across{" "}
                                <strong>
                                    {" "}
                                    E-commerce & Retail, Logistics & Supply
                                    Chain, Fintech, SaaS, Legal Tech,{" "}
                                </strong>{" "}
                                and <strong> Consumer Technology.</strong>
                            </p>
                            <p>
                                I currently lead engineering initiatives across
                                product domains, with growing focus on{" "}
                                <strong> AI-native software </strong> including{" "}
                                <strong>
                                    {" "}
                                    LLM applications, RAG systems, agentic
                                    workflows, orchestration, evaluation
                                    pipelines, and integrating AI
                                    capabilities{" "}
                                </strong>{" "}
                                into existing product & platforms.
                            </p>
                            <p>
                                Beyond my professional work, I tinker around{" "}
                                <strong>open-source tools </strong> and
                                developer utilities focused on improving
                                productivity, share insights from my engineering
                                experiences and explore emerging technologies.
                            </p>
                        </div>
                        <div className="technical-interests">
                            <h4>Technical interests</h4>
                            <div className="tag-list">
                                <span>LLMs</span>
                                <span>RAG</span>
                                <span>Agents</span>
                                <span>Distributed systems</span>
                                <span>APIs</span>
                                <span>Cloud platforms</span>
                                <span>Evaluation pipelines</span>
                                <span>Developer experience</span>
                            </div>
                        </div>
                        <div
                            className="impact-list"
                            aria-label="Selected impact"
                        >
                            <h4>Selected work</h4>
                            <div className="impact-metrics">
                                <div className="impact-metric">
                                    <strong>10+</strong>
                                    <span>years in software engineering</span>
                                </div>
                                <div className="impact-metric">
                                    <strong>6+</strong>
                                    <span>
                                        industries (e-commerce, logistics,
                                        fintech, SaaS, legal tech, consumer)
                                    </span>
                                </div>
                                <div className="impact-metric">
                                    <strong>35K+</strong>
                                    <span>article views</span>
                                </div>
                                <div className="impact-metric">
                                    <strong>16K+</strong>
                                    <span>article reads</span>
                                </div>
                            </div>
                            <ul className="artifact-list">
                                <li>
                                    Recognized as a{" "}
                                    <strong>LinkedIn Top Voice</strong> for
                                    consistently sharing valuable insights on
                                    web development, software engineering, and
                                    emerging technologies.
                                </li>
                                <li>
                                    Built and maintained{" "}
                                    <strong>
                                        open-source Laravel packages
                                    </strong>{" "}
                                    adopted by the developer community,
                                    surpassing{" "}
                                    <strong>5,000+ installations</strong>.
                                </li>
                                <li>
                                    Published a{" "}
                                    <a
                                        href="https://microsoftedge.microsoft.com/addons/search?developer=Rohit%20S."
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <strong>
                                            browser productivity extension
                                        </strong>
                                    </a>{" "}
                                    with{" "}
                                    <strong>500+ active installations</strong>{" "}
                                    that streamlines everyday workflows.
                                </li>
                                <li>
                                    Published a{" "}
                                    <a
                                        href="https://marketplace.visualstudio.com/items?itemName=RohitShirke.secret-masker"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <strong>VS Code extension</strong>
                                    </a>{" "}
                                    that masks secrets across configuration
                                    files.
                                </li>
                            </ul>
                        </div>
                    </section>

                    <aside className="home-sidebar">
                        <LatestPosts />
                    </aside>
                    <section
                        id="contact"
                        className="section home-contact-section"
                    >
                        <div className="contact-cta">
                            <div className="contact-cta-copy">
                                <p className="contact-cta-eyebrow">Contact</p>
                                <h2>Say &quot;hello&quot;.</h2>
                                <p>
                                    Have a project, a question, or just want to
                                    connect? Let&apos;s talk.
                                </p>
                            </div>
                            <Link className="contact-cta-button" to="/contact">
                                Get in touch <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </>
    );
}
