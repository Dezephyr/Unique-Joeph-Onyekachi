// netlify/functions/projects.mts
import { getStore } from '@netlify/blobs';
export default async (req: Request) => {
  const store = getStore('projects');
  if (req.method === 'GET') {
    const list = (await store.get('all', { type: 'json' })) || [];
    return Response.json(list);
  }
  if (req.method === 'POST') {
    const body = await req.json();
    await store.set('all', JSON.stringify(body));
    return Response.json({ success: true });
  }
  return new Response('Method Not Allowed', { status: 405 });
};