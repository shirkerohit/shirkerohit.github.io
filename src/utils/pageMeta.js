import { useEffect } from 'react';

const SITE_ORIGIN = 'https://shirkerohit.github.io';

export function usePageMeta(title, description, path) {
    useEffect(() => {
        const normalizedPath = path.endsWith('/') ? path : `${path}/`;
        const url = `${SITE_ORIGIN}${normalizedPath}`;

        document.title = title;

        const updates = [
            ['meta[name="description"]', 'content', description],
            ['meta[property="og:title"]', 'content', title],
            ['meta[property="og:description"]', 'content', description],
            ['meta[name="twitter:title"]', 'content', title],
            ['meta[name="twitter:description"]', 'content', description],
            ['meta[property="og:url"]', 'content', url],
            ['link[rel="canonical"]', 'href', url],
        ];

        updates.forEach(([selector, attribute, value]) => {
            const element = document.querySelector(selector);
            if (element) {
                element.setAttribute(attribute, value);
            }
        });
    }, [title, description, path]);
}
