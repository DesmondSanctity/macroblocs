import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import axios from 'axios';
import Parser from 'rss-parser';

interface Post {
 guid: string;
 title: string;
 link: string;
 creator: string;
 pubDate: string;
 'content:encoded': string;
 'content:encodedSnippet': string;
}

interface Feed {
 items: Post[];
}

interface BlogContextProps {
 posts: Post[];
 loading: boolean;
 error: string | null;
}

const BlogContext = createContext<BlogContextProps | undefined>(undefined);

export const useBlog = () => {
 const context = useContext(BlogContext);
 if (!context) {
  throw new Error('useBlog must be used within a BlogProvider');
 }
 return context;
};

const MEDIUM_USERNAME = 'cash-in';

export const BlogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
 const [posts, setPosts] = useState<Post[]>([]);
 const [loading, setLoading] = useState<boolean>(true);
 const [error, setError] = useState<string | null>(null);

 useEffect(() => {
  const fetchFeed = async () => {
   try {
    const response = await axios.get(`/api/feed?username=${MEDIUM_USERNAME}`);
    const parser = new Parser<Feed>();
    const feed = await parser.parseString(response.data);
    setPosts(feed.items);
   } catch (err) {
    setError('Failed to fetch Medium feed');
   } finally {
    setLoading(false);
   }
  };

  fetchFeed();
 }, []);

 return (
  <BlogContext.Provider value={{ posts, loading, error }}>
   {children}
  </BlogContext.Provider>
 );
};
