// netlify/functions/content.mts
import { getStore } from '@netlify/blobs';
export default async (req: Request) => {
  const store = getStore('content');
  if (req.method === 'GET') {
    const data = (await store.get('all', { type: 'json' })) || null;
    return Response.json(data);
  }
  if (req.method === 'POST') {
    const body = await req.json();
    await store.set('all', JSON.stringify(body));
    return Response.json({ success: true });
  }
  return new Response('Method Not Allowed', { status: 405 });
};