import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  const stream = new ReadableStream({
    async pull(controller) {
      controller.enqueue(new TextEncoder().encode("Hello, World!"));
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    async cancel() {
      console.log("cancelled");
    },
  });
  return c.body(stream, 200, {
    "content-type": "text/event-stream",
  });
});

export default app;
