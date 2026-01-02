import express from "express";
import { createClient } from "redis";
import { RedisManager } from "./redisClient";

const app = express();
const client = createClient();
client.connect();

const redisClient = new RedisManager();

app.use(express.json());

app.get("/order", async (req, res) => {
  // we take the payload from client
  const { asset, type, price } = { asset: "vinay", type: "buy", price: 1000 };

  // push to queue, stream
  const entryId = await client.xAdd("trade-stream", "*", {
    kind: "create-order",
    asset,
    type,
    price: price.toString(),
  });
  console.log("here");
  console.log(entryId);

  // await redisClient.waitForMessage(entryId);
});

app.listen(3000, () => {
  console.log("listening on port 3000");
});
