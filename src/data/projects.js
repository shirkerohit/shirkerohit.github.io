export const PROJECT_GROUPS = [
    {
        id: 'ai-engineering',
        title: 'AI & Developer Engineering',
        projects: [
            {
                id: 'skillstack',
                name: 'SkillStack',
                kind: 'Skill library',
                description: 'A curated library of skills, workflows and prompts for AI coding agents, with adapters for Claude Code, Codex, Gemini and Cursor.',
                links: [
                    { label: 'Source', href: 'https://github.com/shirkerohit/SkillStack' },
                ],
            },
            {
                id: 'quiettype',
                name: 'QuietType',
                kind: 'Desktop app',
                description: 'Local-first dictation built in Rust and Tauri, transcribing speech with whisper.cpp and keeping a searchable store of everything it hears.',
                links: [
                    { label: 'Source', href: 'https://github.com/shirkerohit/quiettype' },
                ],
            },
            {
                id: 'health-policy-reviewer',
                name: 'Health Policy Reviewer',
                kind: 'Agent skill',
                description: 'An agent skill and deterministic Python auditor that reads a health insurance policy, checks it against IRDAI baselines and a flaw catalogue, then returns a scored recommendation.',
                links: [
                    { label: 'Source', href: 'https://github.com/shirkerohit/health-insurance-policy-reviewer' },
                ],
            },
            {
                id: 'token-tracker',
                name: 'Token Tracker',
                kind: 'CLI tool',
                description: 'A command-line tool that reports API quota and usage across providers such as OpenRouter, Anthropic, OpenAI and Google.',
                links: [
                    { label: 'Source', href: 'https://github.com/shirkerohit/token-tracker' },
                ],
            },
        ],
    },
    {
        id: 'developer-tools',
        title: 'Developer Tools',
        projects: [
            {
                id: 'secret-masker',
                name: 'Secret Masker',
                kind: 'VS Code extension',
                description: 'Visually masks values in .env and other secret files so credentials stay out of screen shares and screenshots.',
                links: [
                    { label: 'Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=RohitShirke.secret-masker' },
                ],
            },
            {
                id: 'markdown-exporter',
                name: 'Markdown Exporter',
                kind: 'VS Code extension',
                description: 'Exports Markdown files to PDF, Word, plain text and PowerPoint without leaving the editor.',
                links: [
                    { label: 'Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=RohitShirke.rs-markdown-exporter' },
                ],
            },
            {
                id: 'env-validator',
                name: 'env-validator',
                kind: 'npm package',
                description: 'Loads .env files based on NODE_ENV and validates configuration against a schema, with defaults and fail-fast errors.',
                links: [
                    { label: 'Package', href: 'https://www.npmjs.com/package/@rohit_shirke/env-validator' },
                ],
            },
            {
                id: 'clear-cache-cookie',
                name: 'Clear Cache & Cookies',
                kind: 'Browser extension',
                description: 'Clears cookies, cache and site storage in one click so app state can be reset while debugging.',
                links: [
                    { label: 'Marketplace', href: 'https://microsoftedge.microsoft.com/addons/detail/clear-cache-and-cookies/opajfeocnjojgpdgmhofmnlijckgpndk' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/clear-cache-cookie-ext' },
                ],
            },
            {
                id: 'focus-flow',
                name: 'Focus Flow',
                kind: 'Browser extension',
                description: 'Ambient soundscapes, a Pomodoro timer, a site blocker and focus goals, all private and offline-first.',
                links: [
                    { label: 'Marketplace', href: 'https://microsoftedge.microsoft.com/addons/detail/focusflow/ohhnchffnippbpfhhjgoanhhopijioai' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/focus-flow' },
                ],
            },
            {
                id: 'unhidy',
                name: 'Unhidy',
                kind: 'Browser extension',
                description: 'Reveals every hidden password field on a page so you can check what you actually typed.',
                links: [
                    { label: 'Marketplace', href: 'https://microsoftedge.microsoft.com/addons/detail/unhidy/dfnmpomlggmlgaicjgdlbknifefbndfl' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/unhidy' },
                ],
            },
            {
                id: 'simply-dark',
                name: 'Simply Dark',
                kind: 'Browser extension',
                description: 'One switch for three dark themes, with the option to pause it on a per-site basis.',
                links: [
                    { label: 'Marketplace', href: 'https://microsoftedge.microsoft.com/addons/detail/simply-dark/fphfhlidbgdblffaclchbliacffmiibn' },
                ],
            },
        ],
    },
    {
        id: 'web-applications',
        title: 'Web Applications & Utilities',
        projects: [
            {
                id: 'expense-tracker',
                name: 'Expense Tracker',
                kind: 'Native mobile app',
                status: 'Coming soon',
                description: 'A native, cross-platform mobile app for recording and understanding everyday spending, with local-first storage and no ads or tracking.',
                links: [
                    { label: 'Details', href: '/projects/expense-tracker', internal: true },
                ],
            },
            {
                id: 'lanshare',
                name: 'LanShare',
                kind: 'Web application',
                description: 'An open-source AirDrop alternative that moves files between devices on the same network, straight from the browser.',
                links: [
                    { label: 'Live', href: 'https://shirkerohit.github.io/lanshare/' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/lanshare' },
                ],
            },
            {
                id: 'tax-helper',
                name: 'Tax Helper',
                kind: 'Web application',
                description: 'A free, plain-language guide to Indian income tax: regimes, slabs, deductions, documents and worked rules.',
                links: [
                    { label: 'Live', href: 'https://shirkerohit.github.io/tax-helper/' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/tax-helper' },
                ],
            },
        ],
    },
    {
        id: 'language-culture',
        title: 'Language & Culture',
        projects: [
            {
                id: 'marathi-kosh',
                name: 'Marathi Kosh',
                kind: 'Language tool',
                description: 'A learning tool that helps non-native speakers read, understand and communicate in Marathi with confidence.',
                links: [
                    { label: 'Live', href: 'https://shirkerohit.github.io/marathi-kosh/' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/marathi-kosh' },
                ],
            },
            {
                id: 'ganpati-darshan',
                name: 'Ganpati Darshan',
                kind: 'Web application',
                description: 'A darshan map and guide to popular Ganesh mandals across Mumbai and the MMR region.',
                links: [
                    { label: 'Live', href: 'https://shirkerohit.github.io/ganapati-darshan/' },
                    { label: 'Source', href: 'https://github.com/shirkerohit/ganapati-darshan' },
                ],
            },
        ],
    },
    {
        id: 'experiments',
        title: 'Experiments',
        projects: [
            {
                id: 'chrome-t-rex',
                name: 'Chrome T-Rex',
                kind: 'Experiment',
                description: 'The offline dinosaur runner, rebuilt as a browser extension.',
                links: [
                    { label: 'Source', href: 'https://github.com/shirkerohit/chrome-t-rex' },
                ],
            },
        ],
    },
];

export const CURRENTLY_EXPLORING = [
    'AI agents and multi-agent systems',
    'RAG and semantic retrieval',
    'MCP and agent integrations',
    'Distributed systems and architecture',
    'Developer productivity and engineering automation',
];
