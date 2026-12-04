import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const document = await readFile(resolve('research/README_LOM-RDM_V3_eng.pdf'));
  return new Response(new Uint8Array(document), {
    headers: { 'Content-Type': 'application/pdf' },
  });
};
