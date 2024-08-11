import React from 'react';
import ReactHtmlParser, { convertNodeToElement } from 'react-html-parser';

interface Heading {
 id: string;
 text: string;
 level: number;
}

export const extractHeadings = (htmlContent: string): Heading[] => {
 const headings: Heading[] = [];

 const options = {
  decodeEntities: true,
  transform: (node: any, index: number) => {
   if (node.type === 'tag' && /^h[1-6]$/.test(node.name)) {
    const level = parseInt(node.name.replace('h', ''), 10);
    const id = node.attribs.id || `heading-${index}`;
    const text = node.children ? node.children[0].data || '' : '';
    headings.push({ id, text, level });
   }
   return convertNodeToElement(node, index, (children: any) => {
    return children;
   });
  }
 };

 ReactHtmlParser(htmlContent, options);

 return headings;
};

export const extractImageAndExcerpt = (html: string) => {
 const imgRegex = /<img[^>]+src="([^">]+)"/g;
 const imgMatch = imgRegex.exec(html);
 const imgSrc = imgMatch ? imgMatch[1] : null;

 const textContent = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
 const excerpt = textContent.length > 400 ? `${textContent.substring(0, 400)}...` : textContent;

 return { imgSrc, excerpt };
};