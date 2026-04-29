const fastify = require("fastify")({ logger: true });

const users = require("./data.json");

/* Collegamento a Fastify */

fastify.get("/", (req, reply) => {
  reply.send({
    hello: "world",
  });
});

/* Lista utenti chiamando rest api su server Fastify */

fastify.get("/users", (req, reply) => {
  const q = req.query;
  const limit = parseInt(q.limit) || 10;
  const offset = parseInt(q.offset) || 0;
  const data = users.slice(offset, limit + offset);

  reply.send({
    users: data,
  });
});

/* Cerca utente singolo id  chiamando rest api su server Fastify */
fastify.get("/users/:id", (req, reply) => {
  const id = req.params.id;
  const user = users.find((user) => user.id === parseInt(id));

  if (!user) {
    reply.send({
      error: 404,
    });
  }

  reply.send({
    user,
  });
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
  }

  console.log("Fastify is running at ${address}");
});
