import { createClient } from "redis";

const client = createClient();
client.connect();

while (true) {
  const respoonse = await client.xRead(
    { key: "trade-stream", id: "$" },
    {
      COUNT: 1,
      BLOCK: 1,
    }
  );

  if (!respoonse) {
    continue;
  }
  console.log(respoonse);
}
