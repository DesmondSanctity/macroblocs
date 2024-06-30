import React from 'react';

interface Heading {
 id: string;
 text: string;
 level: number;
}

interface TableOfContentsProps {
 headings: Heading[];
}

const TableOfContents: React.FC<TableOfContentsProps> = ({ headings }) => {
 return (
  <nav>
   <ul>
    {headings.map((heading) => (
     <li key={heading.id} style={{ marginLeft: (heading.level - 1) * 20 }}>
      <a href={`#${heading.id}`}>{heading.text}</a>
     </li>
    ))}
   </ul>
  </nav>
 );
};

export default TableOfContents;
