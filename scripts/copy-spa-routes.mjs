import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://shirkerohit.github.io';
const IMAGE = `${SITE}/me.jpg`;
const dist = join(process.cwd(), 'dist');
const source = join(dist, 'index.html');
const shell = readFileSync(source, 'utf8');

const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const routes = [
    {
        path: 'writing/',
        title: 'Writing | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        description: 'Field notes on software architecture, AI systems, and practical engineering decisions.',
        heading: 'Writing by Rohit Shirke',
        summary: 'Field notes on software architecture, AI systems, and practical engineering decisions by Rohit Shirke, a senior software engineer and architect in Mumbai.',
        links: [['/', 'Home'], ['/bookshelf/', 'Bookshelf']],
    },
    {
        path: 'bookshelf/',
        title: 'Bookshelf | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        description: 'Books that shaped how I think about systems, leadership, and life.',
        heading: 'Bookshelf of Rohit Shirke',
        summary: 'Books that shaped how Rohit Shirke thinks about systems, leadership, and life. Rohit is a senior software engineer and architect in Mumbai.',
        links: [['/', 'Home'], ['/writing/', 'Writing']],
    },
    {
        path: 'projects/',
        title: 'Projects | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        description: "Things I've been building: independent projects, developer tools and experiments driven by curiosity and practical engineering problems.",
        heading: 'Projects by Rohit Shirke',
        summary: 'Independent projects, developer tools and experiments built by Rohit Shirke, a senior software engineer and architect in Mumbai, including AI agent skills, browser and VS Code extensions, and small web applications.',
        links: [['/', 'Home'], ['/writing/', 'Writing']],
    },
    {
        path: 'contact/',
        title: 'Contact | Rohit Shirke | Senior Software Engineer | Solution Architect | AI Specialist',
        description: 'Get in touch with Rohit Shirke - collaborations, engineering and AI conversations, and questions.',
        heading: 'Contact Rohit Shirke',
        summary: 'Reach out to Rohit Shirke, a senior software engineer, solution architect, and AI specialist in Mumbai, via LinkedIn, X, GitHub, or Medium.',
        links: [['/', 'Home'], ['/writing/', 'Writing'], ['/projects/', 'Projects']],
    },
    {
        path: 'projects/expense-tracker/',
        title: 'Expense Tracker | Rohit Shirke',
        description: 'Local-first, privacy-focused personal expense tracker with optional Drive backup.',
        heading: 'Expense Tracker by Rohit Shirke',
        summary: 'A local-first, privacy-focused personal expense tracker built by Rohit Shirke, with no tracking, no ads, and optional cloud backup.',
        links: [['/', 'Home'], ['/projects/', 'Projects']],
        noindex: true,
    },
    {
        path: 'projects/expense-tracker/privacy/',
        title: 'Expense Tracker Privacy Policy | Rohit Shirke',
        description: 'Privacy policy for the local-first Expense Tracker application.',
        heading: 'Expense Tracker Privacy Policy',
        summary: 'Privacy policy for the local-first Expense Tracker application by Rohit Shirke.',
        links: [['/', 'Home'], ['/projects/expense-tracker/', 'Expense Tracker']],
        noindex: true,
    },
    {
        path: 'projects/expense-tracker/terms/',
        title: 'Expense Tracker Terms | Rohit Shirke',
        description: 'Terms and conditions for the local-first Expense Tracker application.',
        heading: 'Expense Tracker Terms and Conditions',
        summary: 'Terms and conditions for the local-first Expense Tracker application by Rohit Shirke.',
        links: [['/', 'Home'], ['/projects/expense-tracker/', 'Expense Tracker']],
        noindex: true,
    },
];

function buildRouteHtml(base, route) {
    const url = `${SITE}/${route.path}`;
    let html = base;

    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
    html = html.replace(/(<meta name="description"\s*content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
    html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
    html = html.replace(/(<meta property="og:title"\s*content=")[^"]*(")/, `$1${escapeAttr(route.title)}$2`);
    html = html.replace(/(<meta property="og:description"\s*content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
    html = html.replace(/(<meta name="twitter:title"\s*content=")[^"]*(")/, `$1${escapeAttr(route.title)}$2`);
    html = html.replace(/(<meta name="twitter:description"\s*content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${IMAGE}$2`);
    html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${IMAGE}$2`);

    if (route.noindex) {
        html = html.replace(
            /(<meta name="robots"\s*content=")[^"]*(")/,
            '$1noindex, follow$2',
        );
    }

    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

    const nav = route.links
        .map(([href, label]) => `<a href="${href}">${label}</a>`)
        .join(' ');
    const noscript = `
    <noscript>
        <main>
            <h1>${escapeAttr(route.heading)}</h1>
            <p>${escapeAttr(route.summary)}</p>
            <p>${nav}</p>
        </main>
    </noscript>`;
    html = html.replace('</body>', `${noscript}\n    </body>`);

    return html;
}

for (const route of routes) {
    const directory = join(dist, route.path);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), buildRouteHtml(shell, route));
}

console.log(`Generated ${routes.length} route shells with per-route metadata.`);
