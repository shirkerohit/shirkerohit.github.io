import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import { PROJECT_GROUPS, CURRENTLY_EXPLORING } from '../data/projects';
import { usePageMeta } from '../utils/pageMeta';

function ProjectLink({ link }) {
    const className = 'project-link';

    if (link.internal) {
        return (
            <Link className={className} to={link.href}>
                {link.label}
            </Link>
        );
    }

    return (
        <a className={className} href={link.href} target="_blank" rel="noreferrer">
            {link.label}
        </a>
    );
}

function ProjectName({ project }) {
    const primary = project.links[0];

    if (!primary) {
        return <span className="project-name">{project.name}</span>;
    }

    if (primary.internal) {
        return (
            <Link className="project-name" to={primary.href}>
                {project.name}
            </Link>
        );
    }

    return (
        <a className="project-name" href={primary.href} target="_blank" rel="noreferrer">
            {project.name}
        </a>
    );
}

export default function ProjectsPage({ theme, onToggleTheme }) {
    usePageMeta(
        'Projects | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        "Things I've been building: independent projects, developer tools and experiments driven by curiosity and practical engineering problems.",
        '/projects',
    );

    return (
        <>
            <TopBar variant="inner" theme={theme} onToggleTheme={onToggleTheme} />
            <main className="projects-page">
                <section className="section">
                    <div className="section-heading">
                        <p className="eyebrow">Projects</p>
                        <h3>Things I&apos;ve been building.</h3>
                        <p className="section-sub">
                            Independent projects, developer tools and experiments driven by curiosity
                            and practical engineering problems.
                        </p>
                    </div>

                    <div className="project-groups">
                        {PROJECT_GROUPS.map((group) => (
                            <section
                                key={group.id}
                                className="project-group"
                                aria-labelledby={`group-${group.id}`}
                            >
                                <h4 className="project-group-title" id={`group-${group.id}`}>
                                    {group.title}
                                </h4>
                                <div className="project-rows">
                                    {group.projects.map((project) => (
                                        <article className="project-row" key={project.id}>
                                            <div className="project-row-body">
                                                <div className="project-row-head">
                                                    <ProjectName project={project} />
                                                    <span className="project-kind">{project.kind}</span>
                                                    {project.status && (
                                                        <span className="project-status">{project.status}</span>
                                                    )}
                                                </div>
                                                <p className="project-row-desc">{project.description}</p>
                                            </div>
                                            <div className="project-links">
                                                {project.links.map((link) => (
                                                    <ProjectLink key={link.label} link={link} />
                                                ))}
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </section>

                <section className="section project-exploring">
                    <div className="section-heading">
                        <p className="eyebrow">Currently exploring</p>
                        <h4>
                            Not shipped products, just the areas my reading and side work keeps
                            returning to.
                        </h4>
                    </div>
                    <div className="rail-block">
                        <ul className="exploring-list">
                            {CURRENTLY_EXPLORING.map((interest) => (
                                <li key={interest}>{interest}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="section-links">
                        <a
                            className="primary-link"
                            href="https://github.com/shirkerohit"
                            target="_blank"
                            rel="noreferrer"
                        >
                            All repositories on GitHub
                        </a>
                        <Link className="secondary-link" to="/">
                            Back to home
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
