import fs from 'fs';
import path from 'path';
import { Item } from '../models/item';
import { randomUUID } from 'crypto';

const DATA_PATH = path.join(__dirname, '..', '..', 'data', 'items.json');

function readAll(): Item[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw) as Item[];
  } catch (e) {
    return [];
  }
}

function writeAll(items: Item[]) {
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(items, null, 2), 'utf-8');
}

export const itemService = {
  list(): Item[] {
    return readAll();
  },
  get(id: string): Item | undefined {
    return readAll().find(i => i.id === id);
  },
  create(data: Omit<Item, 'id'>): Item {
    const items = readAll();
  const item: Item = { id: randomUUID(), ...data };
    items.push(item);
    writeAll(items);
    return item;
  },
  update(id: string, patch: Partial<Omit<Item, 'id'>>): Item | undefined {
    const items = readAll();
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return undefined;
    items[idx] = { ...items[idx], ...patch };
    writeAll(items);
    return items[idx];
  },
  delete(id: string): boolean {
    const items = readAll();
    const filtered = items.filter(i => i.id !== id);
    if (filtered.length === items.length) return false;
    writeAll(filtered);
    return true;
  }
};
