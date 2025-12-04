import Fastify from 'fastify';
import cors from '@fastify/cors';
import { itemsRoutes } from './routes/items';

const fastify = Fastify({ logger: true });

fastify.register(cors, {
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
});

fastify.register(async function (instance) {
  await itemsRoutes(instance);
});

const start = async () => {
  try {
  await fastify.listen({ port: 5000, host: '0.0.0.0' });
  console.log('Server listening on 5000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
