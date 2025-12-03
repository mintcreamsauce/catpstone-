import fs from 'fs/promises';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

export async function read<T = unknown>(file: string): Promise<T[]> {
  const p = path.join(dataDir, file);
  try {
    const txt = await fs.readFile(p, 'utf-8');
    return JSON.parse(txt || '[]') as T[];
  } catch (e: unknown) {
    const err = e as { code?: string };
    if (err && err.code === 'ENOENT') return [] as T[];
    throw e;
  }
}

export async function write(file: string, data: unknown): Promise<void> {
  const p = path.join(dataDir, file);
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(p, JSON.stringify(data, null, 2), 'utf-8');
}
