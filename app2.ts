import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  // Create a ReadableStream that sends human-readable random data for 1 second
  const randomDataStream = new ReadableStream({
    start(controller) {
      const startTime = Date.now();
      const endTime = startTime + 1000; // 1 second duration

      // Possible words to send as random data
      const words = [
        "apple",
        "banana",
        "cherry",
        "date",
        "elderberry",
        "fig",
        "grape",
        "honeydew",
        "kiwi",
        "lemon",
        "mango",
        "nectarine",
        "orange",
        "peach",
        "quince",
        "raspberry",
        "strawberry",
        "tangerine",
        "watermelon",
        "data",
        "stream",
        "random",
        "javascript",
        "testing",
        "hello",
        "world",
        "example",
        "readable",
        "content",
      ];

      function pushRandomData() {
        // Check if 1 second has elapsed
        if (Date.now() >= endTime) {
          controller.close();
          return;
        }

        // Generate random human-readable data
        const randomString = generateRandomString(words);

        // Convert string to a format for the stream
        const encoder = new TextEncoder();
        const data = encoder.encode(randomString);

        // Enqueue the random data to the stream
        controller.enqueue(data);

        // Schedule the next data push
        setTimeout(pushRandomData, 50); // Push data every 50ms
      }

      function generateRandomString(wordArray: string[]) {
        // Create a random sentence with 2-5 words
        const wordCount = 2 + Math.floor(Math.random() * 4);
        let result = "";

        for (let i = 0; i < wordCount; i++) {
          const randomIndex = Math.floor(Math.random() * wordArray.length);
          result += wordArray[randomIndex];

          // Add space between words
          if (i < wordCount - 1) {
            result += " ";
          }
        }

        return result + "\n";
      }

      // Start pushing data
      pushRandomData();
    },
  });

  return new Response(randomDataStream);
});

export default app;
