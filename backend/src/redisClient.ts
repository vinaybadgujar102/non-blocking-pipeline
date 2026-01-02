import { createClient, type RedisClientType } from "redis";

export class RedisManager {
  private client: RedisClientType;

  constructor() {
    this.client = createClient();
    this.client.connect();
  }

  async runloopnonblockingExample() {
    while (true) {
      console.log("do something");
      await new Promise((resolve) => {
        setTimeout(resolve, 0);
      });
    }
  }

  async runloopblockingExample() {
    // so if we call this the callstack would never be empty as the console log will
    // kept pushing in the call stack
    while (true) {
      console.log("logging");
    }
  }

  async waitForMessage(callBackId: string) {
    this.client.xRead({ key: "trade-stream", id: "$" }, { BLOCK: 10 });
  }
}
