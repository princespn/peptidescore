// components/blog/TableOfContents.tsx
'use client';

import { useState, useEffect } from 'react';


export default function TableOfContents({ content }) {
    const [headings, setHeadings] = useState([]);
    const [activeId, setActiveId] = useState('');

    useEffect(() => {
        const extractHeadings = (nodes) => {
            const headings = [];

            const traverse = (node, level = 2) => {
                if (node.type === 'heading' && node.children) {
                    const text = node.children.map(child => child.text || '').join(' ');
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    headings.push({ id, text, level });
                }

                if (node.children) {
                    node.children.forEach(child => traverse(child, level));
                }
            };

            nodes.forEach(node => traverse(node));
            return headings;
        };

        const extractedHeadings = extractHeadings(content.root.children);
        setHeadings(extractedHeadings);
    }, [content]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '0% 0% -80% 0%' }
        );

        headings.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [headings]);

    if (headings.length === 0) return null;

    return (
        <nav className="sticky top-24 p-6 bg-white rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Table of Contents</h3>
            <ul className="space-y-2">
                {headings.map((heading) => (
                    <li key={heading.id}>
                        <a
                            href={`#${heading.id}`}
                            className={`block py-1 text-sm transition-colors hover:text-blue-600 ${activeId === heading.id
                                ? 'text-blue-600 font-medium'
                                : 'text-gray-600'
                                }`}
                            style={{ paddingLeft: `${(heading.level - 2) * 12}px` }}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(heading.id)?.scrollIntoView({
                                    behavior: 'smooth'
                                });
                            }}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}