import React from 'react';

const RichTextRenderer = ({ data, className }) => {
    if (!data || !data.root || !data.root.children) {
        return null;
    }

    const renderNode = (node, index) => {
        switch (node.type) {
            case 'heading':
                const Tag = node.tag || 'h2';
                return React.createElement(
                    Tag,
                    {
                        key: index,
                        className: getHeadingClass(node.tag)
                    },
                    node.children.map(renderNode)
                );

            case 'paragraph':
                return (
                    <p key={index} className={className}>
                        {node.children.map(renderNode)}
                    </p>
                );

            case 'text':
                if (node.format & 1) {
                    return <b key={index}>{node.text}</b>;
                }
                if (node.format & 2) {
                    return <i key={index}>{node.text}</i>;
                }
                if (node.format & 4) {
                    return <u key={index}>{node.text}</u>;
                }
                return node.text;

            default:
                return null;
        }
    };

    const getHeadingClass = (tag) => {
        switch (tag) {
            case 'h1':
                return 'font-inter font-semibold text-[#2C2E3E] sm:text-[52px] text-[32px] sm:leading-[74px] leading-[30px] tracking-normal sm:text-start';
            case 'h2':
                return 'font-inter font-semibold text-[#2C2E3E] sm:text-[32px] text-[32px] sm:leading-[34px] leading-[30px] tracking-normal sm:text-start';
            default:
                return 'font-inter font-semibold text-[#2C2E3E] sm:text-[24px] text-[20px] leading-normal tracking-normal sm:text-start';
        }
    };

    return (
        <div className="space-y-4">
            {data.root.children.map((node, index) => renderNode(node, index))}
        </div>
    );
};

export default RichTextRenderer;