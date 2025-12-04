import { FastifyInstance } from 'fastify';
import { itemService } from '../services/itemService';
import { ItemCreateSchema, ItemUpdateSchema, ItemQuerySchema, ItemIdParamSchema, ItemListQuery, ItemIdParams } from '../schemas/itemSchema';

export async function itemsRoutes(fastify: FastifyInstance) {
  fastify.get('/items', async (request, reply) => {
    const parsed = ItemQuerySchema.safeParse(request.query);
    if (!parsed.success) return reply.status(400).send({ error: parsed.error.format() });
    const { city, minPrice, maxPrice, minSurface, maxSurface, page, limit } = parsed.data as ItemListQuery;
    let items = itemService.list();

    if (city) items = items.filter(item => item.city.toLowerCase() === city.toLowerCase());
    if (minPrice !== undefined) items = items.filter(item => item.price >= minPrice);
    if (maxPrice !== undefined) items = items.filter(item => item.price <= maxPrice);
    if (minSurface !== undefined) items = items.filter(item => item.surface !== undefined && item.surface >= minSurface);
    if (maxSurface !== undefined) items = items.filter(item => item.surface !== undefined && item.surface <= maxSurface);

    const pageNum = page ?? 1;
    const pageSize = limit ?? 10;
    const start = (pageNum - 1) * pageSize;
    const end = start + pageSize;

    return {
      items: items.slice(start, end),
      total: items.length,
      page: pageNum,
      limit: pageSize
    };
  });

  fastify.get('/items/:id', async (request, reply) => {
    const parsed = ItemIdParamSchema.safeParse(request.params);
    if (!parsed.success) return reply.status(400).send({ error: parsed.error.format() });
    const { id } = parsed.data as ItemIdParams;
    const item = itemService.get(id);
    if (!item) return reply.status(404).send({ message: 'Not found' });
    return item;
  });

  fastify.post('/items', async (request, reply) => {
    const parse = ItemCreateSchema.safeParse(request.body);
    if (!parse.success) return reply.status(400).send({ error: parse.error.format() });
    const created = itemService.create(parse.data);
    return reply.status(201).send(created);
  });

  fastify.put('/items/:id', async (request, reply) => {
    const idParsed = ItemIdParamSchema.safeParse(request.params);
    if (!idParsed.success) return reply.status(400).send({ error: idParsed.error.format() });
    const { id } = idParsed.data as ItemIdParams;
    const parse = ItemUpdateSchema.safeParse(request.body);
    if (!parse.success) return reply.status(400).send({ error: parse.error.format() });
    const updated = itemService.update(id, parse.data);
    if (!updated) return reply.status(404).send({ message: 'Not found' });
    return updated;
  });

  fastify.delete('/items/:id', async (request, reply) => {
    const parsed = ItemIdParamSchema.safeParse(request.params);
    if (!parsed.success) return reply.status(400).send({ error: parsed.error.format() });
    const { id } = parsed.data as ItemIdParams;
    const ok = itemService.delete(id);
    if (!ok) return reply.status(404).send({ message: 'Not found' });
    return { ok: true };
  });
}
