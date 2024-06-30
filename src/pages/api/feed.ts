import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
 const { username } = req.query;
 if (!username) {
  return res.status(400).json({ error: 'Username is required' });
 }

 try {
  const response = await axios.get(`https://medium.com/feed/@${username}`);
  res.status(200).send(response.data);
 } catch (error) {
  res.status(500).json({ error: 'Failed to fetch Medium feed' });
 }
}
